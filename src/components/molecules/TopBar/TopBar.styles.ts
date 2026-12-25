import { focusRingStyles } from '@styles/focus';

export const topBarStyles = [
  'sticky top-0 z-30 flex items-center gap-3 bg-(--surface-primary) px-4',
  'min-h-[calc(theme(spacing.14)_+_env(safe-area-inset-top))] pt-[env(safe-area-inset-top)]',
].join(' ');

export const topBarTitleStyles = 'min-w-0 flex-1 font-semibold wrap-anywhere';

export const topBarButtonStyles = [
  'inline-flex size-11 shrink-0 items-center justify-center rounded-full text-(--text-primary)',
  '-mx-2.5 transition-colors motion-reduce:transition-none hover:bg-(--surface-secondary)',
  focusRingStyles,
].join(' ');
