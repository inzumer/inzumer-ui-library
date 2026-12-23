import { cn } from '@utils';
import { focusRingStyles } from '@styles/focus';

const VARIANTS = {
  primary:
    'border-(--btn-primary-border) bg-(--btn-primary-bg) text-(--btn-primary-text) hover:bg-(--btn-primary-bg-hover) active:bg-(--btn-primary-bg-active)',
  secondary:
    'border-(--btn-secondary-border) bg-(--btn-secondary-bg) text-(--btn-secondary-text) hover:bg-(--btn-secondary-bg-hover) active:bg-(--btn-secondary-bg-active)',
  ghost:
    'border-(--btn-ghost-border) bg-(--btn-ghost-bg) text-(--btn-ghost-text) hover:bg-(--btn-ghost-bg-hover) active:bg-(--btn-ghost-bg-active)',
  destructive:
    'border-(--btn-destructive-border) bg-(--btn-destructive-bg) text-(--btn-destructive-text) hover:bg-(--btn-destructive-bg-hover) active:bg-(--btn-destructive-bg-active)',
};

const SIZES = {
  sm: 'h-8 px-3 text-xs',
  md: 'h-10 px-4 text-sm',
  lg: 'h-12 px-6 text-base',
  icon: 'h-10 w-10 text-sm leading-none',
};

const EDGES = {
  start: '-ms-4 ps-4',
  end: '-me-4 pe-4',
};

const DISABLED = 'pointer-events-none opacity-50';

const LOADING =
  'pointer-events-none animate-pulse opacity-80 motion-reduce:animate-[pulse_2.4s_ease-in-out_infinite]';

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

/** Builds the classes of a button from its props; `className` goes last so it always wins. */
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
    'inline-flex items-center justify-center gap-2 border font-medium select-none',
    'transition-colors duration-150 ease-in-out',
    focusRingStyles,
    VARIANTS[variant],
    SIZES[size],
    edge && EDGES[edge],
    rounded ? 'rounded-full' : 'rounded-md',
    fullWidth && 'w-full',
    disabled && DISABLED,
    loading && LOADING,
    className,
  );
