import { cn } from '@utils';
import { scrollbarStyles } from '@styles/scrollbar';

const navbarHoverStyles = [
  'hover:bg-[rgb(var(--color-primary-50))] hover:text-[rgb(var(--color-primary-800))]',
  'in-data-[color-scheme=dark]:hover:bg-[rgb(var(--color-primary-950))] in-data-[color-scheme=dark]:hover:text-[rgb(var(--color-primary-100))]',
].join(' ');

export const navbarStyles =
  'flex items-center gap-4 border-b border-(--border-default) bg-(--surface-primary) px-4 py-2 pt-safe-1';

const ALIGNS = {
  start: 'justify-start',
  center: 'justify-center',
  end: 'justify-end',
};

export interface NavbarListStyleProps {
  align?: keyof typeof ALIGNS | undefined;
}

export const navbarListStyles = ({ align = 'end' }: NavbarListStyleProps): string =>
  cn('flex gap-1 overflow-x-auto whitespace-nowrap', scrollbarStyles, ALIGNS[align]);

export const navbarLinkStyles = [
  'inline-flex touch-target--height items-center rounded-control px-3 text-(--text-secondary)',
  'transition-control',
  navbarHoverStyles,
  'focus-ring',
  'aria-[current=page]:font-semibold aria-[current=page]:text-(--text-primary)',
].join(' ');

export const navbarMenuButtonStyles = [
  'ms-auto inline-center touch-target shrink-0 rounded-control text-(--text-primary) md:hidden',
  navbarHoverStyles,
  'focus-ring',
].join(' ');

export const navbarMenuLinkStyles = [
  'flex min-h-14 items-center justify-end rounded-control text-xl font-semibold text-inherit',
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current',
  'aria-[current=page]:underline aria-[current=page]:underline-offset-8',
].join(' ');

export const navbarPanelStyles = [
  'fixed layer-overlay flex min-w-56 flex-col gap-1 rounded-card border border-(--border-default) bg-(--surface-primary) p-2 elevation-overlay',
].join(' ');

export const navbarPanelLinkStyles = [
  'flex touch-target--height items-center rounded-control px-3 text-(--text-primary)',
  navbarHoverStyles,
  'focus-ring',
  'aria-[current=page]:font-semibold',
].join(' ');

export const navbarGroupLabelStyles =
  'mt-4 block text-xs font-semibold tracking-wider uppercase opacity-80';
