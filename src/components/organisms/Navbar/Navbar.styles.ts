import { cn } from '@utils';
import { focusRingStyles } from '@styles/focus';

const navbarHoverStyles = [
  'hover:bg-[rgb(var(--color-primary-50))] hover:text-[rgb(var(--color-primary-800))]',
  'in-data-[color-scheme=dark]:hover:bg-[rgb(var(--color-primary-950))] in-data-[color-scheme=dark]:hover:text-[rgb(var(--color-primary-100))]',
].join(' ');

export const navbarStyles =
  'flex items-center gap-4 border-b border-(--border-default) bg-(--surface-primary) px-4 py-2 pt-[calc(theme(spacing.1)_+_env(safe-area-inset-top))]';

const ALIGNS = {
  start: 'justify-start',
  center: 'justify-center',
  end: 'justify-end',
};

export interface NavbarListStyleProps {
  align?: keyof typeof ALIGNS | undefined;
}

export const navbarListStyles = ({ align = 'end' }: NavbarListStyleProps): string =>
  cn('flex gap-1 overflow-x-auto whitespace-nowrap', ALIGNS[align]);

export const navbarLinkStyles = [
  'inline-flex min-h-11 items-center rounded-md px-3 text-(--text-secondary)',
  'transition-colors motion-reduce:transition-none',
  navbarHoverStyles,
  focusRingStyles,
  'aria-[current=page]:font-semibold aria-[current=page]:text-(--text-primary)',
].join(' ');

export const navbarMenuButtonStyles = [
  'ms-auto inline-flex size-11 shrink-0 items-center justify-center rounded-md text-(--text-primary) md:hidden',
  navbarHoverStyles,
  focusRingStyles,
].join(' ');

export const navbarMenuLinkStyles = [
  'flex min-h-14 items-center justify-end rounded-md text-xl font-semibold text-inherit',
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current',
  'aria-[current=page]:underline aria-[current=page]:underline-offset-8',
].join(' ');

export const navbarPanelStyles = [
  'fixed z-50 flex min-w-56 flex-col gap-1 rounded-xl border border-(--border-default) bg-(--surface-primary) p-2 shadow-lg',
].join(' ');

export const navbarPanelLinkStyles = [
  'flex min-h-11 items-center rounded-md px-3 text-(--text-primary)',
  navbarHoverStyles,
  focusRingStyles,
  'aria-[current=page]:font-semibold',
].join(' ');

export const navbarGroupLabelStyles =
  'mt-4 block text-xs font-semibold tracking-wider uppercase opacity-80';
