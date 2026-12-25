import { useDismissableLayer } from '@hooks';
import { cn } from '@utils';
import {
  forwardRef,
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  type KeyboardEvent,
} from 'react';
import { Field, fieldAria } from '@components/atoms/Field';
import {
  fieldLabelInsets,
  type FieldControlStyleProps,
} from '@components/atoms/Field/Field.styles';
import { iconStyles } from '@components/atoms/Icon/Icon.styles';
import { ExpandMoreIcon } from '@components/atoms/Icons';
import { RichText } from '@components/atoms/RichText';
import { selectChevronStyles, selectStyles } from '@components/atoms/Select/Select.styles';
import {
  dropdownCheckStyles,
  dropdownChevronStyles,
  dropdownListStyles,
  dropdownOptionStyles,
  dropdownPlaceholderStyles,
  dropdownTriggerStyles,
  dropdownValueStyles,
} from './Dropdown.styles';

export interface DropdownOption {
  value: string;
  label: string;
  track?: string;
}

export type DropdownProps = FieldControlStyleProps & {
  label: string;
  options: DropdownOption[];
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  hint?: string;
  error?: string;
  disabled?: boolean;
  required?: boolean;
  id?: string;
  'data-track'?: string;
  name?: string;
  className?: string;
};

export const Dropdown = forwardRef<HTMLButtonElement, DropdownProps>(
  (
    {
      label,
      options,
      value,
      onChange,
      placeholder,
      hint,
      error,
      disabled,
      required,
      id: idProp,
      'data-track': track,
      name,
      inputSize,
      state,
      rounded,
      className,
    },
    ref,
  ) => {
    const generatedId = useId();
    const id = idProp ?? generatedId;
    const labelId = `${id}-label`;
    const listId = `${id}-listbox`;
    const containerRef = useRef<HTMLDivElement>(null);
    const listRef = useRef<HTMLUListElement>(null);
    const [open, setOpen] = useState(false);
    const matchIndex = options.findIndex((option) => option.value === value);
    const selectedIndex = matchIndex < 0 && !placeholder ? 0 : matchIndex;
    const startIndex = Math.max(0, selectedIndex);
    const showsPlaceholder = selectedIndex < 0;
    const [activeIndex, setActiveIndex] = useState(startIndex);
    const last = options.length - 1;
    const labelInset = rounded ? fieldLabelInsets[inputSize ?? 'md'] : undefined;
    const resolvedState = error ? 'error' : state;

    const close = useCallback(() => setOpen(false), []);
    useDismissableLayer(open, close, containerRef);

    useEffect(() => {
      if (open) {
        listRef.current?.children[activeIndex]?.scrollIntoView?.({ block: 'nearest' });
      }
    }, [open, activeIndex]);

    const openAt = (index: number) => {
      setActiveIndex(index);
      setOpen(true);
    };

    const choose = (index: number) => {
      const option = options[index];
      if (option && option.value !== value) {
        onChange(option.value);
      }

      setOpen(false);
    };

    const indexForLetter = (key: string) => {
      const start = (open ? activeIndex : selectedIndex) + 1;
      const ordered = [...options.slice(start), ...options.slice(0, start)];
      const match = ordered.find((option) =>
        option.label.toLowerCase().startsWith(key.toLowerCase()),
      );

      return match ? options.indexOf(match) : -1;
    };

    const closesList = (key: string) => open && key === 'Escape';

    const openKeys: Record<string, () => void> = {
      ArrowDown: () => setActiveIndex((index) => Math.min(last, index + 1)),
      ArrowUp: () => setActiveIndex((index) => Math.max(0, index - 1)),
      Home: () => setActiveIndex(0),
      End: () => setActiveIndex(last),
      Enter: () => choose(activeIndex),
      ' ': () => choose(activeIndex),
      Escape: close,
    };

    const closedKeys: Record<string, () => void> = {
      ArrowDown: () => openAt(startIndex),
      ArrowUp: () => openAt(startIndex),
      Home: () => openAt(0),
      End: () => openAt(last),
      Enter: () => openAt(startIndex),
      ' ': () => openAt(startIndex),
    };

    const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
      if (event.key === 'Tab') {
        close();

        return;
      }

      if (closesList(event.key)) {
        event.stopPropagation();
      }

      const action = (open ? openKeys : closedKeys)[event.key];
      if (action) {
        event.preventDefault();
        action();

        return;
      }

      if (event.key.length === 1 && event.key.trim() !== '') {
        const index = indexForLetter(event.key);
        if (index >= 0 && open) {
          setActiveIndex(index);
        } else if (index >= 0) {
          choose(index);
        }
      }
    };

    return (
      <Field
        id={id}
        label={label}
        labelId={labelId}
        labelClassName={labelInset}
        errorClassName={labelInset}
        hint={hint}
        error={error}
        className={className}
      >
        <div ref={containerRef} className="relative">
          <button
            ref={ref}
            id={id}
            data-testid={idProp}
            data-track={track}
            type="button"
            role="combobox"
            aria-expanded={open}
            aria-controls={listId}
            aria-labelledby={`${labelId} ${id}`}
            aria-activedescendant={open ? `${id}-option-${activeIndex}` : undefined}
            {...fieldAria(id, { hint, error })}
            aria-required={required || undefined}
            disabled={disabled}
            onClick={() => (open ? close() : openAt(startIndex))}
            onKeyDown={handleKeyDown}
            className={selectStyles({
              state: resolvedState,
              inputSize,
              rounded,
              className: dropdownTriggerStyles,
            })}
          >
            <RichText
              as="span"
              variant="s3"
              className={cn(
                dropdownValueStyles,
                showsPlaceholder ? dropdownPlaceholderStyles : 'text-inherit',
              )}
            >
              {showsPlaceholder ? placeholder : options[selectedIndex]?.label}
            </RichText>
          </button>
          <ExpandMoreIcon
            className={iconStyles({
              className: cn(selectChevronStyles, dropdownChevronStyles, open && 'rotate-180'),
            })}
          />
          {name && <input type="hidden" name={name} value={value} />}
          <ul
            ref={listRef}
            id={listId}
            role="listbox"
            aria-labelledby={labelId}
            tabIndex={-1}
            hidden={!open}
            className={dropdownListStyles}
          >
            {options.map((option, index) => {
              const selected = index === selectedIndex;

              return (
                <li
                  key={option.value}
                  id={`${id}-option-${index}`}
                  data-testid={idProp && `${idProp}-option-${index}`}
                  data-track={option.track}
                  role="option"
                  aria-selected={selected}
                  onPointerDown={(event) => event.preventDefault()}
                  onPointerEnter={() => setActiveIndex(index)}
                  onClick={() => choose(index)}
                  className={dropdownOptionStyles({ active: index === activeIndex, selected })}
                >
                  <RichText as="span" variant="s3" className="text-inherit">
                    {option.label}
                  </RichText>
                  {selected && (
                    <svg
                      aria-hidden
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={2.5}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className={dropdownCheckStyles}
                    >
                      <path d="M5 12l5 5 9-10" />
                    </svg>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      </Field>
    );
  },
);

Dropdown.displayName = 'Dropdown';
