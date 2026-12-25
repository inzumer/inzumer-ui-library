export const fieldControlStyles = [
  'flex w-full rounded-control border border-(--input-border) bg-(--input-bg) text-(--input-text)',
  'transition-control focus-ring',
  'focus-visible:border-(--input-border-focus)',
  'disabled-state--self',
].join(' ');

export const FIELD_STATES = {
  default: '',
  error: 'border-(--input-border-error) focus-visible:ring-(--border-error)',
};

export const FIELD_SIZES = {
  sm: 'control-height--sm px-2 text-xs',
  md: 'control-height--md px-3 text-sm',
  lg: 'control-height--lg px-4 text-base',
};

export interface FieldControlStyleProps {
  state?: keyof typeof FIELD_STATES | undefined;
  inputSize?: keyof typeof FIELD_SIZES | undefined;
  rounded?: boolean | undefined;
  className?: string | undefined;
}

export const formFieldsStyles = 'flex flex-col gap-5';

export const fieldStyles = 'flex flex-col gap-1.5';
export const fieldLabelAreaStyles = '-mb-1.5 flex pb-1.5';
export const fieldLabelStyles = 'text-sm font-medium text-(--text-primary)';
export const fieldLabelInsets = {
  sm: 'px-2',
  md: 'px-3',
  lg: 'px-4',
} as const;
export const fieldErrorStyles = 'text-sm text-(--border-error)';
export const fieldHintStyles = 'text-xs text-(--text-secondary)';
export const fieldMessageRowStyles = 'flex items-start justify-between gap-3';
export const fieldCounterStyles = 'ms-auto shrink-0 text-xs tabular-nums text-(--text-secondary)';
