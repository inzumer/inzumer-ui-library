import { cn } from '@utils';

const SIZES = {
  md: 'touch-target',
  lg: 'h-12 w-12',
};

const VARIANTS = {
  ghost: 'text-(--text-secondary) hover:bg-(--surface-secondary) hover:text-(--text-primary)',
  outline:
    'border border-(--border-default) text-(--text-primary) hover:border-(--border-strong) hover:bg-(--surface-secondary)',
  solid: 'btn-fill--primary hover:brightness-95',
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
    'inline-center shrink-0 rounded-full transition-control',
    'focus-ring',
    '[&>svg]:h-1/2 [&>svg]:w-1/2',
    SIZES[size],
    VARIANTS[variant],
    className,
  );
