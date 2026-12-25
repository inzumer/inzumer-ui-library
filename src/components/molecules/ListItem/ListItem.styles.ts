import { focusRingStyles } from '@styles/focus';

export const listItemStyles = [
  'flex w-full min-h-16 gap-3 rounded-lg bg-(--surface-secondary) px-4 py-3 text-left',
].join(' ');

export const listItemInteractiveStyles = [
  'transition-colors motion-reduce:transition-none hover:bg-(--surface-tertiary)',
  focusRingStyles,
].join(' ');

export const listItemLeadingStyles = 'flex shrink-0';

export const listItemIconStyles = [
  'inline-flex size-10 shrink-0 items-center justify-center rounded-full',
  'bg-[rgb(var(--color-primary-100))] text-[rgb(var(--color-primary-700))]',
  'in-data-[color-scheme=dark]:bg-[rgb(var(--color-primary-900))] in-data-[color-scheme=dark]:text-[rgb(var(--color-primary-100))]',
].join(' ');

export const listItemTextStyles = 'flex min-w-0 flex-1 flex-col gap-0.5';

export const listItemTitleStyles = 'font-medium';

export const listItemSubtitleStyles = 'text-(--text-secondary)';

export const listItemTrailingStyles = 'flex h-6 shrink-0 items-center text-(--text-secondary)';
