import { useDismissableLayer, useEmailSuggestions } from '@hooks';
import {
  forwardRef,
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  type FocusEvent,
  type InputHTMLAttributes,
  type KeyboardEvent,
  type MouseEvent,
} from 'react';
import { Field, fieldAria } from '@components/atoms/Field';
import {
  fieldLabelInsets,
  type FieldControlStyleProps,
} from '@components/atoms/Field/Field.styles';
import { inputStyles } from '@components/atoms/Input/Input.styles';
import { RichText } from '@components/atoms/RichText';
import { dropdownListStyles, dropdownOptionStyles } from '../Dropdown/Dropdown.styles';

export type EmailInputProps = Omit<
  InputHTMLAttributes<HTMLInputElement>,
  'defaultValue' | 'onChange' | 'type' | 'value'
> &
  FieldControlStyleProps & {
    label?: string;
    hint?: string;
    error?: string;
    value: string;
    onChange: (value: string) => void;
    domains?: readonly string[];
    suggestionLimit?: number;
  };

export const EmailInput = forwardRef<HTMLInputElement, EmailInputProps>(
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
      value,
      onChange,
      domains,
      suggestionLimit,
      disabled,
      onFocus,
      onBlur,
      onKeyDown,
      onMouseDown,
      onClick,
      ...props
    },
    ref,
  ) => {
    const generatedId = useId();
    const id = idProp ?? generatedId;
    const listId = `${id}-suggestions`;
    const suggestions = useEmailSuggestions(value, {
      ...(domains ? { domains } : {}),
      ...(suggestionLimit !== undefined ? { limit: suggestionLimit } : {}),
    });
    const [open, setOpen] = useState(false);
    const wasOpen = useRef(false);
    const containerRef = useRef<HTMLDivElement>(null);
    const [activeIndex, setActiveIndex] = useState(-1);
    const activeOptionIndex = activeIndex < suggestions.length ? activeIndex : -1;
    const isOpen = open && suggestions.length > 0 && !disabled;

    const lastSuggestions = useRef(suggestions);
    const listedSuggestions = isOpen ? suggestions : lastSuggestions.current;

    useEffect(() => {
      if (isOpen) {
        lastSuggestions.current = suggestions;
      }
    }, [isOpen, suggestions]);

    const close = useCallback(() => setOpen(false), []);
    useDismissableLayer(isOpen, close, containerRef);

    const chooseSuggestion = (index: number) => {
      const suggestion = suggestions[index];

      if (suggestion) {
        onChange(suggestion);
        close();
      }
    };

    const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
      onKeyDown?.(event);

      if (event.defaultPrevented || suggestions.length === 0) {
        return;
      }

      if (event.key === 'ArrowDown') {
        event.preventDefault();
        setOpen(true);
        setActiveIndex(Math.min(suggestions.length - 1, activeOptionIndex + 1));
      } else if (event.key === 'ArrowUp') {
        event.preventDefault();
        setOpen(true);
        setActiveIndex(Math.max(0, activeOptionIndex - 1));
      } else if (event.key === 'Enter' && isOpen && activeOptionIndex >= 0) {
        event.preventDefault();
        chooseSuggestion(activeOptionIndex);
      } else if (event.key === 'Escape' && isOpen) {
        event.preventDefault();
        event.stopPropagation();
        close();
      }
    };

    const handleMouseDown = (event: MouseEvent<HTMLInputElement>) => {
      onMouseDown?.(event);
      wasOpen.current = isOpen;
    };

    const handleClick = (event: MouseEvent<HTMLInputElement>) => {
      onClick?.(event);
      setOpen(!wasOpen.current);
      wasOpen.current = false;
    };

    const handleFocus = (event: FocusEvent<HTMLInputElement>) => {
      onFocus?.(event);
      if (!event.defaultPrevented) {
        setOpen(true);
      }
    };

    const handleBlur = (event: FocusEvent<HTMLInputElement>) => {
      onBlur?.(event);
      close();
    };

    return (
      <Field
        id={id}
        label={label}
        labelClassName={rounded ? fieldLabelInsets[inputSize ?? 'md'] : undefined}
        errorClassName={rounded ? fieldLabelInsets[inputSize ?? 'md'] : undefined}
        hint={hint}
        error={error}
      >
        <div ref={containerRef} className="relative">
          <input
            {...props}
            ref={ref}
            id={id}
            type="email"
            value={value}
            disabled={disabled}
            data-testid={idProp}
            role="combobox"
            aria-autocomplete="list"
            aria-expanded={isOpen}
            aria-controls={listId}
            aria-activedescendant={
              isOpen && activeOptionIndex >= 0 ? `${id}-option-${activeOptionIndex}` : undefined
            }
            {...fieldAria(id, { hint, error })}
            className={inputStyles({
              state: error ? 'error' : state,
              inputSize,
              rounded,
              className,
            })}
            onChange={(event) => {
              onChange(event.currentTarget.value);
              setActiveIndex(-1);
              setOpen(true);
            }}
            onMouseDown={handleMouseDown}
            onClick={handleClick}
            onFocus={handleFocus}
            onBlur={handleBlur}
            onKeyDown={handleKeyDown}
          />
          <ul
            id={listId}
            role="listbox"
            aria-label={label ? `${label} suggestions` : 'Email suggestions'}
            hidden={!isOpen}
            className={dropdownListStyles}
          >
            {listedSuggestions.map((suggestion, index) => (
              <li
                key={suggestion}
                id={`${id}-option-${index}`}
                role="option"
                aria-selected={index === activeOptionIndex}
                onPointerDown={(event) => event.preventDefault()}
                onPointerEnter={() => setActiveIndex(index)}
                onClick={() => chooseSuggestion(index)}
                className={dropdownOptionStyles({ active: index === activeOptionIndex })}
              >
                <RichText as="span" variant="s3" className="text-inherit">
                  {suggestion}
                </RichText>
              </li>
            ))}
          </ul>
        </div>
      </Field>
    );
  },
);

EmailInput.displayName = 'EmailInput';
