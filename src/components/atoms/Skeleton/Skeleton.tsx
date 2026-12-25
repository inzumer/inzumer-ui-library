import { forwardRef, type HTMLAttributes } from 'react';
import { skeletonStyles, type SkeletonStyleProps } from './Skeleton.styles';

export type SkeletonProps = HTMLAttributes<HTMLSpanElement> &
  SkeletonStyleProps & {
    width?: string | number;
    height?: string | number;
    label?: string;
  };

export const Skeleton = forwardRef<HTMLSpanElement, SkeletonProps>(
  (
    { shape, animation, width = '100%', height, label = 'Loading', className, style, ...props },
    ref,
  ) => (
    <span
      ref={ref}
      aria-hidden={label ? undefined : true}
      aria-label={label}
      role={label ? 'status' : undefined}
      className={skeletonStyles({ shape, animation, className })}
      style={{ width, height: height ?? (shape === 'text' ? '1em' : undefined), ...style }}
      {...props}
    />
  ),
);

Skeleton.displayName = 'Skeleton';
