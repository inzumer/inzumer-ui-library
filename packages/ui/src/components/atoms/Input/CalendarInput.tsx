import { useDismissableLayer, useMergedRef } from '@hooks';
import { cn, idAttributes } from '@utils';
import {
  forwardRef,
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  type FocusEvent,
  type KeyboardEvent,
  type MouseEvent,
} from 'react';
import { Field, fieldAria } from '@components/atoms/Field';
import { fieldLabelInsets } from '@components/atoms/Field/Field.styles';
import { CalendarIcon } from '@components/atoms/Icons/material/CalendarIcon';
import type { CalendarButton, CalendarLabels, CalendarProps } from '@components/molecules/Calendar';
import { getLoadedCalendar, loadCalendar } from './CalendarInput.loader';
import {
  calendarInputControlStyles,
  calendarInputTriggerIconStyles,
  calendarInputTriggerStyles,
  calendarPanelBodyStyles,
  calendarReservedSpaceStyles,
} from './CalendarInput.styles';
import { CalendarPanel } from './CalendarPanel';
import type { InputProps } from './Input';
import { inputStyles } from './Input.styles';

export type CalendarInputButton = 'open' | CalendarButton;

export type CalendarInputLabels = CalendarLabels & { open: string };

export type CalendarInputProps = Omit<
  InputProps,
  'type' | 'min' | 'max' | 'step' | 'value' | 'defaultValue'
> &
  Pick<CalendarProps, 'min' | 'max' | 'periods' | 'locale' | 'weekStartsOn' | 'startView'> & {
    type: 'calendar';
    value?: string;
    defaultValue?: string;
    labels?: Partial<CalendarInputLabels>;
    buttonIds?: Partial<Record<CalendarInputButton, string>>;
    buttonTracks?: Partial<Record<CalendarInputButton, string>>;
  };

const DEFAULT_OPEN_LABEL = 'Open calendar';

const PICKER_KEYS = [' ', 'F4'];

/** Writes a value as if it was typed, so React and form libraries get their usual change event. */
const typeValue = (input: HTMLInputElement, value: string) => {
  Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')?.set?.call(input, value);
  input.dispatchEvent(new Event('input', { bubbles: true }));
};

/** Opens the picker of the browser, for when the calendar could not be downloaded. */
const openNativePicker = (input: HTMLInputElement | null) => {
  try {
    input?.showPicker();
  } catch {
    input?.focus();
  }
};

/** Native date field that opens a themed calendar instead of the browser's one. */
export const CalendarInput = forwardRef<HTMLInputElement, CalendarInputProps>(
  (
    {
      className,
      state,
      inputSize,
      rounded,
      label,
      hint,
      error,
      id: idProp,
      min,
      max,
      required,
      disabled,
      readOnly,
      periods,
      locale,
      weekStartsOn,
      startView,
      labels,
      buttonIds = {},
      buttonTracks = {},
      onChange,
      onClick,
      onKeyDown,
      ...props
    },
    ref,
  ) => {
    const generatedId = useId();
    const id = idProp ?? generatedId;
    const calendarId = `${id}-calendar`;
    const containerRef = useRef<HTMLDivElement>(null);
    const inputRef = useRef<HTMLInputElement | null>(null);
    const triggerRef = useRef<HTMLButtonElement>(null);
    const setInputRef = useMergedRef(ref, inputRef);
    const [open, setOpen] = useState(false);
    const [Calendar, setCalendar] = useState(() => getLoadedCalendar());
    const [spaceReserved, setSpaceReserved] = useState(false);
    const [selected, setSelected] = useState('');
    const openLabel = labels?.open ?? DEFAULT_OPEN_LABEL;
    const inset = rounded ? fieldLabelInsets[inputSize ?? 'md'] : undefined;
    const locked = disabled || readOnly;

    const close = useCallback(() => setOpen(false), []);
    useDismissableLayer(open, close, containerRef);

    useEffect(() => {
      loadCalendar().then(
        (calendar) => setCalendar(() => calendar),
        () => undefined,
      );
    }, []);

    const openCalendar = () => {
      setSelected(inputRef.current?.value ?? '');
      setSpaceReserved(true);
      setOpen(true);

      if (!Calendar) {
        loadCalendar().then(
          (calendar) => setCalendar(() => calendar),
          () => {
            close();
            openNativePicker(inputRef.current);
          },
        );
      }
    };

    const select = (date: string) => {
      if (inputRef.current) {
        typeValue(inputRef.current, date);
      }

      close();
      triggerRef.current?.focus();
    };

    const handleInputClick = (event: MouseEvent<HTMLInputElement>) => {
      onClick?.(event);
      event.preventDefault();
      close();
    };

    const handleEscape = (event: KeyboardEvent<HTMLElement>) => {
      if (open && event.key === 'Escape') {
        event.stopPropagation();
        close();
        triggerRef.current?.focus();
      }
    };

    const handleInputKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
      onKeyDown?.(event);
      handleEscape(event);
      const opensPicker =
        PICKER_KEYS.includes(event.key) || (event.altKey && event.key === 'ArrowDown');

      if (opensPicker && !locked && !event.defaultPrevented) {
        event.preventDefault();
        openCalendar();
      }
    };

    const handleBlur = (event: FocusEvent<HTMLDivElement>) => {
      if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) {
        close();
      }
    };

    return (
      <Field
        id={id}
        label={label}
        labelClassName={inset}
        errorClassName={inset}
        hint={hint}
        error={error}
      >
        <div ref={containerRef} className="relative" onBlur={handleBlur}>
          <input
            data-testid={idProp}
            {...props}
            ref={setInputRef}
            id={id}
            type="date"
            min={min}
            max={max}
            required={required}
            disabled={disabled}
            readOnly={readOnly}
            {...fieldAria(id, { hint, error })}
            className={cn(
              inputStyles({ state: error ? 'error' : state, inputSize, rounded }),
              calendarInputControlStyles,
              className,
            )}
            onChange={onChange}
            onClick={handleInputClick}
            onKeyDown={handleInputKeyDown}
          />
          <button
            ref={triggerRef}
            {...idAttributes(buttonIds.open, buttonTracks.open)}
            type="button"
            aria-label={label ? `${openLabel}: ${label}` : openLabel}
            aria-haspopup="dialog"
            aria-expanded={open}
            aria-controls={open ? calendarId : undefined}
            disabled={locked}
            className={calendarInputTriggerStyles({ rounded: Boolean(rounded), disabled: locked })}
            onClick={() => (open ? close() : openCalendar())}
            onKeyDown={handleEscape}
          >
            <CalendarIcon className={calendarInputTriggerIconStyles} />
          </button>
          {spaceReserved && <div aria-hidden className={calendarReservedSpaceStyles} />}
          {open && (
            <CalendarPanel id={calendarId} label={openLabel} busy={!Calendar}>
              {Calendar && (
                <Calendar
                  cellTestId={idProp}
                  value={selected}
                  onSelect={select}
                  min={min}
                  max={max}
                  periods={periods}
                  locale={locale}
                  weekStartsOn={weekStartsOn}
                  startView={startView}
                  labels={labels}
                  buttonIds={buttonIds}
                  buttonTracks={buttonTracks}
                  rounded={Boolean(rounded)}
                  clearable={!required}
                  focusOnMount
                  tabIndex={-1}
                  className={calendarPanelBodyStyles}
                  onKeyDown={handleEscape}
                />
              )}
            </CalendarPanel>
          )}
        </div>
      </Field>
    );
  },
);

CalendarInput.displayName = 'CalendarInput';
