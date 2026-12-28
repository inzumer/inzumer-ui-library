import { cn, surfaceStyles, type FrameProps } from '@utils';

const SIZES = {
  sm: 'gap-1.5 px-2.5 py-1 text-xs font-bold',
  md: 'touch-target--height gap-2 px-4 text-sm font-semibold',
};

export interface BadgeStyleProps extends FrameProps {
  size?: keyof typeof SIZES | undefined;
  uppercase?: boolean | undefined;
  className?: string | undefined;
}

export const badgeStyles = ({
  size = 'sm',
  uppercase,
  className,
  ...frame
}: BadgeStyleProps): string =>
  cn(
    'inline-flex items-center rounded-full',
    'bg-(--badge-bg,var(--surface-secondary)) text-(--badge-text,var(--text-primary))',
    SIZES[size],
    uppercase && 'uppercase tracking-wide',
    surfaceStyles(frame),
    className,
  );

export const badgeIconStyles = 'inline-center size-[1.25em] shrink-0';
