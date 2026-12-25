export const topBarStyles = [
  'sticky top-0 z-30 flex items-center gap-3 bg-(--surface-primary) px-4',
  'min-h-[calc(theme(spacing.14)_+_env(safe-area-inset-top))] pt-safe-0',
].join(' ');

export const topBarTitleStyles = 'min-w-0 flex-1 font-semibold wrap-anywhere';

export const topBarButtonStyles = [
  'inline-center touch-target shrink-0 rounded-full text-(--text-primary)',
  '-mx-2.5 transition-control hover:bg-(--surface-secondary)',
  'focus-ring',
].join(' ');
