import { cn } from '@utils';

const VARIANTS = {
  primary:
    'border-(--btn-primary-border) btn-fill--primary hover:bg-(--btn-primary-bg-hover) active:bg-(--btn-primary-bg-active)',
  secondary:
    'border-(--btn-secondary-border) bg-(--btn-secondary-bg) text-(--btn-secondary-text) hover:bg-(--btn-secondary-bg-hover) active:bg-(--btn-secondary-bg-active)',
  ghost:
    'border-(--btn-ghost-border) bg-(--btn-ghost-bg) text-(--btn-ghost-text) hover:bg-(--btn-ghost-bg-hover) active:bg-(--btn-ghost-bg-active)',
  destructive:
    'border-(--btn-destructive-border) bg-(--btn-destructive-bg) text-(--btn-destructive-text) hover:bg-(--btn-destructive-bg-hover) active:bg-(--btn-destructive-bg-active)',
};

const SIZES = {
  sm: 'control-height--sm px-3 text-xs',
  md: 'control-height--md px-4 text-sm',
  lg: 'control-height--lg px-6 text-base',
  icon: 'control-height--md w-[var(--control-height-md,theme(spacing.10))] text-sm leading-none',
};

const EDGES = {
  start: '-ms-4 ps-4',
  end: '-me-4 pe-4',
};

const DISABLED = 'pointer-events-none disabled-state';

const LOADING = 'pointer-events-none loading-state opacity-80';

export interface ButtonStyleProps {
  variant?: keyof typeof VARIANTS | undefined;
  size?: keyof typeof SIZES | undefined;
  edge?: keyof typeof EDGES | undefined;
  fullWidth?: boolean | undefined;
  rounded?: boolean | undefined;
  disabled?: boolean | undefined;
  loading?: boolean | undefined;
  className?: string | undefined;
}

export const buttonStyles = ({
  variant = 'primary',
  size = 'md',
  edge,
  fullWidth,
  rounded,
  disabled,
  loading,
  className,
}: ButtonStyleProps = {}): string =>
  cn(
    'inline-center gap-2 border font-medium select-none',
    'transition-control focus-ring',
    VARIANTS[variant],
    SIZES[size],
    edge && EDGES[edge],
    rounded ? 'rounded-full' : 'rounded-control',
    fullWidth && 'w-full',
    disabled && DISABLED,
    loading && LOADING,
    className,
  );
