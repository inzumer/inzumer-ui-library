import { cn, surfaceStyles, type SurfaceProps } from '@utils';
import { iconStyles } from '@components/atoms/Icon/Icon.styles';

export type ListItemTrailingAlign = 'title' | 'center';

export interface ListItemStyleProps extends SurfaceProps {
  centered?: boolean | undefined;
  interactive?: boolean | undefined;
  className?: string | undefined;
}

export const listItemStyles = ({
  centered,
  interactive,
  className,
  ...surface
}: ListItemStyleProps): string =>
  cn(
    'flex w-full min-h-16 gap-3 rounded-item bg-(--surface-secondary) px-4 py-3 text-left',
    centered ? 'items-center' : 'items-start',
    interactive && 'transition-control focus-ring',
    interactive && surface.radius === 'none' && 'focus-ring--inset',
    interactive &&
      (surface.background === 'tertiary'
        ? 'hover:bg-(--surface-secondary)'
        : 'hover:bg-(--surface-tertiary)'),
    surfaceStyles(surface),
    className,
  );

export const listItemLeadingStyles = 'flex shrink-0';

const ACCENT =
  'text-[rgb(var(--color-primary-700))] in-data-[color-scheme=dark]:text-[rgb(var(--color-primary-100))]';

export const listItemIconStyles = cn(
  'inline-center size-10 shrink-0 rounded-full bg-[rgb(var(--color-primary-100))]',
  'in-data-[color-scheme=dark]:bg-[rgb(var(--color-primary-900))]',
  ACCENT,
);

export const listItemChevronStyles = cn(iconStyles({ size: 'lg' }), ACCENT);

export const listItemTextStyles = 'flex min-w-0 flex-1 flex-col gap-0.5';

export const listItemTitleStyles = 'font-medium';

export const listItemSubtitleStyles = 'text-(--text-secondary)';

export interface ListItemTrailingStyleProps {
  align?: ListItemTrailingAlign | undefined;
}

export const listItemTrailingStyles = ({ align }: ListItemTrailingStyleProps = {}): string =>
  cn('flex h-6 shrink-0 items-center text-(--text-secondary)', align === 'center' && 'self-center');
