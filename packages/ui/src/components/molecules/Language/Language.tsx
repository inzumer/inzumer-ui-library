import { cn, idAttributes } from '@utils';
import { forwardRef, useRef, type HTMLAttributes, type KeyboardEvent } from 'react';
import { languageOptionStyles, languageStyles } from './Language.styles';

export interface LanguageOption {
  id?: string;
  track?: string;
  value: string;
  label: string;
  href?: string;
}

export type LanguageProps = Omit<HTMLAttributes<HTMLDivElement>, 'onChange'> & {
  options: LanguageOption[];
  value: string;
  onChange?: (value: string) => void;
};

const NEXT_KEYS = new Set(['ArrowRight', 'ArrowDown']);
const PREVIOUS_KEYS = new Set(['ArrowLeft', 'ArrowUp']);

/** Segmented single choice (WAI-ARIA radio group); options with `href` render as links. Name it with `aria-label` or `aria-labelledby`. */
export const Language = forwardRef<HTMLDivElement, LanguageProps>(
  ({ options, value, onChange, className, ...props }, ref) => {
    const buttonRefs = useRef(new Map<string, HTMLElement>());
    const selectedIndex = options.findIndex((option) => option.value === value);
    const focusableIndex = selectedIndex === -1 ? 0 : selectedIndex;

    const select = (index: number) => {
      const option = options[index];
      if (!option) {
        return;
      }

      buttonRefs.current.get(option.value)?.focus();
      if (!option.href && option.value !== value) {
        onChange?.(option.value);
      }
    };

    const handleKeyDown = (event: KeyboardEvent<HTMLElement>, current: number) => {
      const last = options.length - 1;
      let target: number | null = null;
      if (NEXT_KEYS.has(event.key)) {
        target = current === last ? 0 : current + 1;
      } else if (PREVIOUS_KEYS.has(event.key)) {
        target = current === 0 ? last : current - 1;
      } else if (event.key === 'Home') {
        target = 0;
      } else if (event.key === 'End') {
        target = last;
      }

      if (target !== null) {
        event.preventDefault();
        select(target);
      }
    };

    return (
      <div
        ref={ref}
        role="radiogroup"
        aria-label="Language selector"
        className={cn(languageStyles, className)}
        {...props}
      >
        {options.map((option, index) => {
          const selected = option.value === value;

          const optionProps = {
            ...idAttributes(option.id, option.track),
            ref: (node: HTMLElement | null) => {
              if (node) {
                buttonRefs.current.set(option.value, node);
              } else {
                buttonRefs.current.delete(option.value);
              }
            },
            role: 'radio',
            'aria-checked': selected,
            tabIndex: index === focusableIndex ? 0 : -1,
            onClick: () => onChange?.(option.value),
            onKeyDown: (event: KeyboardEvent<HTMLElement>) => handleKeyDown(event, index),
            className: languageOptionStyles({ selected }),
          };

          return option.href ? (
            <a key={option.value} href={option.href} hrefLang={option.value} {...optionProps}>
              {option.label}
            </a>
          ) : (
            <button key={option.value} type="button" {...optionProps}>
              {option.label}
            </button>
          );
        })}
      </div>
    );
  },
);

Language.displayName = 'Language';
