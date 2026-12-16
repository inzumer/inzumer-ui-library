import { focusRingStyles } from '@styles/focus';

export const tabBarStyles = [
  'pointer-events-none fixed inset-x-0 bottom-0 z-40 flex justify-center',
  'pb-[calc(0.75rem_+_env(safe-area-inset-bottom))]',
].join(' ');

export const tabBarListStyles = [
  'pointer-events-auto flex w-[90%] max-w-[768px] items-center justify-between gap-1 rounded-full px-3 py-1.5',
  'border border-(--border-default) bg-(--surface-secondary) shadow-lg',
].join(' ');

export const tabBarItemStyles = [
  'inline-flex size-12 items-center justify-center rounded-full text-(--text-secondary)',
  'transition-colors motion-reduce:transition-none',
  'hover:text-(--text-primary)',
  'aria-[current=page]:bg-[rgb(var(--color-primary-100))] aria-[current=page]:text-[rgb(var(--color-primary-700))]',
  'dark:aria-[current=page]:bg-[rgb(var(--color-primary-900))] dark:aria-[current=page]:text-[rgb(var(--color-primary-100))]',
  focusRingStyles,
].join(' ');

export const tabBarActionStyles = [
  'inline-flex size-12 items-center justify-center rounded-full',
  'bg-(--btn-primary-bg) text-(--btn-primary-text) shadow-md',
  'hover:bg-(--btn-primary-bg-hover) active:bg-(--btn-primary-bg-active)',
  'transition-colors motion-reduce:transition-none',
  focusRingStyles,
].join(' ');
