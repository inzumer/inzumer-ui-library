import { cn } from '@utils';
import { peerFocusRingStyles } from '@styles/focus';

export const checkboxLabelStyles = 'inline-flex items-start gap-3';

export const checkboxLabelDisabledStyles = 'cursor-not-allowed';

export const checkboxBoxWrapperStyles =
  'relative inline-flex h-6 w-6 shrink-0 items-center justify-center';

export const checkboxInputStyles = 'peer sr-only';

export const checkboxLabelTextStyles = 'pt-0.5 text-sm text-(--text-primary)';

export interface CheckboxBoxStyleProps {
  checked?: boolean | undefined;
  className?: string | undefined;
}

export const checkboxBoxStyles = ({ checked, className }: CheckboxBoxStyleProps): string =>
  cn(
    'inline-flex h-5 w-5 items-center justify-center rounded-sm border-2 transition-colors duration-150 ease-in-out',
    peerFocusRingStyles,
    'peer-disabled:cursor-not-allowed peer-disabled:opacity-50',
    checked
      ? 'border-(--btn-primary-bg) bg-(--btn-primary-bg) text-(--btn-primary-text)'
      : 'border-(--border-strong) bg-transparent text-transparent',
    className,
  );

export const checkboxIconStyles = 'h-4 w-4';
