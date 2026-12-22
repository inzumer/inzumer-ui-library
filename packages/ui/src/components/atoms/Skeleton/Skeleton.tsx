import { cn } from '@utils';
import type { VariantProps } from 'class-variance-authority';
import { forwardRef, type HTMLAttributes } from 'react';
import { skeletonStyles } from './Skeleton.styles';

export type SkeletonProps = HTMLAttributes<HTMLSpanElement> &
  VariantProps<typeof skeletonStyles> & {
    width?: string | number;
    height?: string | number;
    label?: string;
  };

/** Placeholder shape for content that is still loading. */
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
      className={cn(skeletonStyles({ shape, animation }), className)}
      style={{ width, height: height ?? (shape === 'text' ? '1em' : undefined), ...style }}
      {...props}
    />
  ),
);

Skeleton.displayName = 'Skeleton';
