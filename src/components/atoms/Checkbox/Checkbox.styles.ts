import { cn } from '@utils';

export const checkboxLabelStyles = 'inline-flex items-start gap-3';

export const checkboxLabelDisabledStyles = 'cursor-not-allowed';

export const checkboxBoxWrapperStyles = 'relative inline-center h-6 w-6 shrink-0';

export const checkboxInputStyles = 'peer sr-only';

export const checkboxLabelTextStyles = 'pt-0.5 text-sm text-(--text-primary)';

export interface CheckboxBoxStyleProps {
  checked?: boolean | undefined;
  className?: string | undefined;
}

export const checkboxBoxStyles = ({ checked, className }: CheckboxBoxStyleProps): string =>
  cn(
    'inline-center h-5 w-5 rounded-sm border-2 transition-control',
    'focus-ring--peer',
    'peer-disabled:cursor-not-allowed peer-disabled:opacity-50',
    checked
      ? 'border-(--btn-primary-bg) btn-fill--primary'
      : 'border-(--border-strong) bg-transparent text-transparent',
    className,
  );

export const checkboxIconStyles = 'h-4 w-4';
