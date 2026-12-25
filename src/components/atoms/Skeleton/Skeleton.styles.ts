import { cn } from '@utils';

const SHAPES = {
  rectangle: 'rounded-control',
  circle: 'rounded-full',
  text: 'rounded-sm',
};

const ANIMATIONS = {
  pulse: 'animate-pulse',
  none: 'animate-none',
};

export interface SkeletonStyleProps {
  shape?: keyof typeof SHAPES | undefined;
  animation?: keyof typeof ANIMATIONS | undefined;
  className?: string | undefined;
}

export const skeletonStyles = ({
  shape = 'rectangle',
  animation = 'pulse',
  className,
}: SkeletonStyleProps): string =>
  cn(
    'block animate-pulse bg-(--surface-secondary)',
    SHAPES[shape],
    ANIMATIONS[animation],
    className,
  );
