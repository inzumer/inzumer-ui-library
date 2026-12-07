import { focusRingStyles } from '@styles/focus';
import { cva } from 'class-variance-authority';

export const languageStyles =
  'inline-flex items-center gap-1 rounded-md border border-(--border-default) bg-(--surface-secondary) p-1';

export const languageOptionStyles = cva(
  [
    'rounded px-2.5 py-1 text-xs font-semibold uppercase transition-colors duration-200 ease-out',
    focusRingStyles,
  ],
  {
    variants: {
      selected: {
        true: 'bg-(--btn-primary-bg) text-(--btn-primary-text)',
        false: 'text-(--text-secondary) hover:text-(--text-primary)',
      },
    },
    defaultVariants: {
      selected: false,
    },
  },
);
