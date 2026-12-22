import { Field, fieldAria, Icon } from '@components';
import { useDismissableLayer, useMergedRef } from '@hooks';
import { cn, idAttributes } from '@utils';
import {
  forwardRef,
  useCallback,
  useId,
  useRef,
  useState,
  type FocusEvent,
  type KeyboardEvent,
  type MouseEvent,
} from 'react';
import { fieldLabelInsets } from '@components/atoms/Field/Field.styles';
import type { InputProps } from '@components/atoms/Input';
import { inputStyles } from '@components/atoms/Input/Input.styles';
import { Calendar, type CalendarButton, type CalendarLabels } from './Calendar';
import { isIsoDate } from './DateInput.calendar';
import {
  dateInputControlStyles,
  dateInputTriggerIconStyles,
  dateInputTriggerStyles,
} from './DateInput.styles';

export type DateInputLabels = CalendarLabels;

export type DateInputProps = Omit<
  InputProps,
  'type' | 'min' | 'max' | 'step' | 'value' | 'defaultValue'
> & {
  value?: string;
  defaultValue?: string;
  min?: string | undefined;
  max?: string | undefined;
  locale?: string;
  weekStartsOn?: 0 | 1 | 2 | 3 | 4 | 5 | 6;
  startView?: 'days' | 'years';
  labels?: Partial<DateInputLabels>;
  buttonIds?: Partial<Record<CalendarButton, string>>;
  buttonTracks?: Partial<Record<CalendarButton, string>>;
};

const DEFAULT_LABELS: DateInputLabels = {
  open: 'Open calendar',
  previousMonth: 'Previous month',
  nextMonth: 'Next month',
  previousYear: 'Previous year',
  nextYear: 'Next year',
  chooseYear: 'Choose a year',
  today: 'Today',
  clear: 'Clear',
};

const PANEL_WIDTH = 320;
const PAGE_MARGIN = 16;
const PICKER_KEYS = [' ', 'F4'];

/** Side the panel lines up with: the left of the field, unless it only fits from the right. */
const panelAlign = (field: DOMRect | undefined, viewport: number) => {
  const width = Math.min(PANEL_WIDTH, viewport - 2 * PAGE_MARGIN);
  const { left = 0, right = 0 } = field ?? {};

  return left + width > viewport && right - width >= 0 ? 'end' : 'start';
};

/** Writes a value as if it was typed, so React and form libraries get their usual change event. */
const typeValue = (input: HTMLInputElement, value: string) => {
  Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')?.set?.call(input, value);
  input.dispatchEvent(new Event('input', { bubbles: true }));
};

/** Native date field that opens a themed calendar instead of the browser's one. */
export const DateInput = forwardRef<HTMLInputElement, DateInputProps>(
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
      locale = 'en',
      weekStartsOn = 1,
      startView = 'days',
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
    const [selected, setSelected] = useState('');
    const [align, setAlign] = useState<'start' | 'end'>('start');
    const texts = { ...DEFAULT_LABELS, ...labels };
    const inset = rounded ? fieldLabelInsets[inputSize ?? 'md'] : undefined;
    const locked = disabled || readOnly;

    const close = useCallback(() => setOpen(false), []);
    useDismissableLayer(open, close, containerRef);

    const openCalendar = () => {
      setAlign(
        panelAlign(
          containerRef.current?.getBoundingClientRect(),
          document.documentElement.clientWidth,
        ),
      );
      setSelected(inputRef.current?.value ?? '');
      setOpen(true);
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
    };

    const handleInputKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
      onKeyDown?.(event);
      const opensPicker =
        PICKER_KEYS.includes(event.key) || (event.altKey && event.key === 'ArrowDown');

      if (opensPicker && !locked && !event.defaultPrevented) {
        event.preventDefault();
        openCalendar();
      }
    };

    const handleEscape = (event: KeyboardEvent<HTMLDivElement>) => {
      if (open && event.key === 'Escape') {
        event.stopPropagation();
        close();
        triggerRef.current?.focus();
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
        {/* eslint-disable-next-line jsx-a11y/no-static-element-interactions */}
        <div ref={containerRef} className="relative" onKeyDown={handleEscape} onBlur={handleBlur}>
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
              dateInputControlStyles,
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
            aria-label={label ? `${texts.open}: ${label}` : texts.open}
            aria-haspopup="dialog"
            aria-expanded={open}
            aria-controls={open ? calendarId : undefined}
            disabled={locked}
            className={dateInputTriggerStyles({ rounded })}
            onClick={() => (open ? close() : openCalendar())}
          >
            <Icon name="calendar" className={dateInputTriggerIconStyles} />
          </button>
          {open && (
            <Calendar
              id={calendarId}
              testId={idProp}
              value={isIsoDate(selected) ? selected : ''}
              range={{ min: min || undefined, max: max || undefined }}
              locale={locale}
              weekStartsOn={weekStartsOn}
              startView={startView}
              labels={texts}
              buttonIds={buttonIds}
              buttonTracks={buttonTracks}
              align={align}
              rounded={Boolean(rounded)}
              clearable={!required}
              onSelect={select}
            />
          )}
        </div>
      </Field>
    );
  },
);

DateInput.displayName = 'DateInput';
