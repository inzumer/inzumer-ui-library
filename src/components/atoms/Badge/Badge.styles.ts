import { cn } from '@utils';

const SIZES = {
  sm: 'gap-1.5 px-2.5 py-1 text-xs font-bold',
  md: 'min-h-11 gap-2 px-4 text-sm font-semibold',
};

const RADII = {
  none: 'rounded-none',
  sm: 'rounded-sm',
  md: 'rounded-md',
  lg: 'rounded-lg',
  full: 'rounded-full',
};

export interface BadgeStyleProps {
  size?: keyof typeof SIZES | undefined;
  radius?: keyof typeof RADII | undefined;
  uppercase?: boolean | undefined;
  className?: string | undefined;
}

export const badgeStyles = ({
  size = 'sm',
  radius = 'full',
  uppercase,
  className,
}: BadgeStyleProps): string =>
  cn(
    'inline-flex items-center',
    'bg-(--badge-bg,var(--surface-secondary)) text-(--badge-text,var(--text-primary))',
    SIZES[size],
    RADII[radius],
    uppercase && 'uppercase tracking-wide',
    className,
  );

export const badgeIconStyles = 'inline-flex size-[1.25em] shrink-0 items-center justify-center';
