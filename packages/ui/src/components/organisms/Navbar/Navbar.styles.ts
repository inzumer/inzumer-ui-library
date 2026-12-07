import { cva } from 'class-variance-authority';

export const navbarStyles =
  'flex items-center gap-4 border-b border-(--border-default) bg-(--surface-primary) px-4 py-2 pt-[calc(0.5rem_+_env(safe-area-inset-top))]';

export const navbarListStyles = cva('flex gap-1 overflow-x-auto whitespace-nowrap', {
  variants: {
    align: {
      start: 'justify-start',
      center: 'justify-center',
      end: 'justify-end',
    },
  },
  defaultVariants: {
    align: 'end',
  },
});

export const navbarLinkStyles = [
  'inline-flex min-h-11 items-center rounded-md px-3 text-(--text-secondary)',
  'transition-colors motion-reduce:transition-none',
  'hover:bg-(--surface-secondary) hover:text-(--text-primary)',
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--border-focus)',
  'aria-[current=page]:font-semibold aria-[current=page]:text-(--text-primary)',
].join(' ');

export const navbarMenuButtonStyles = [
  'ms-auto inline-flex size-11 shrink-0 items-center justify-center rounded-md text-(--text-primary) md:hidden',
  'hover:bg-(--surface-secondary)',
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--border-focus)',
].join(' ');

export const navbarMenuLinkStyles = [
  'flex min-h-14 items-center justify-end rounded-md text-xl font-semibold text-inherit',
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current',
  'aria-[current=page]:underline aria-[current=page]:underline-offset-8',
].join(' ');
