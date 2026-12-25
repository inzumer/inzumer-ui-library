import { cn } from '@utils';
import { focusRingStyles } from '@styles/focus';

const SIZES = {
  md: 'h-11 w-11',
  lg: 'h-12 w-12',
};

const VARIANTS = {
  ghost: 'text-(--text-secondary) hover:bg-(--surface-secondary) hover:text-(--text-primary)',
  outline:
    'border border-(--border-default) text-(--text-primary) hover:border-(--border-strong) hover:bg-(--surface-secondary)',
  solid: 'bg-(--btn-primary-bg) text-(--btn-primary-text) hover:brightness-95',
};

export interface IconLinkStyleProps {
  size?: keyof typeof SIZES | undefined;
  variant?: keyof typeof VARIANTS | undefined;
  className?: string | undefined;
}

export const iconLinkStyles = ({
  size = 'md',
  variant = 'ghost',
  className,
}: IconLinkStyleProps): string =>
  cn(
    'inline-flex shrink-0 items-center justify-center rounded-full transition-colors duration-150 motion-reduce:transition-none',
    focusRingStyles,
    '[&>svg]:h-1/2 [&>svg]:w-1/2',
    SIZES[size],
    VARIANTS[variant],
    className,
  );
