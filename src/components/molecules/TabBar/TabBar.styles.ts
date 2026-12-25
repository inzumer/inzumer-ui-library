const floatingShadow =
  'shadow-[0_12px_32px_-8px_rgb(var(--color-primary-900)/0.28),0_2px_8px_rgb(var(--color-primary-900)/0.10)]';

export const tabBarStyles = [
  'pointer-events-none fixed inset-x-0 bottom-0 z-40 flex items-center justify-center gap-2 px-2',
  'pb-safe-2',
].join(' ');

export const tabBarListStyles = [
  'pointer-events-auto flex min-w-0 max-w-[768px] flex-1 items-center gap-1 rounded-full px-2 py-1.5',
  'panel',
  floatingShadow,
].join(' ');

export const tabBarItemStyles = [
  'inline-center h-14 w-full min-w-14 flex-col gap-1 rounded-full px-1',
  'text-xs font-semibold text-(--text-secondary)',
  'transition-control',
  'aria-[current=page]:text-(--text-link)',
  'focus-ring',
].join(' ');

export const tabBarListItemStyles = 'flex min-w-0 flex-1 justify-center';

export const tabBarLabelStyles = 'max-w-20 truncate leading-4';

export const tabBarActionStyles = [
  'pointer-events-auto inline-center size-14 shrink-0 rounded-full',
  'btn-fill--primary',
  'shadow-[0_10px_24px_-6px_rgb(var(--color-primary-600)/0.55),0_2px_6px_rgb(var(--color-primary-900)/0.18)]',
  'active:bg-(--btn-primary-bg-active)',
  'transition-control focus-ring',
].join(' ');
