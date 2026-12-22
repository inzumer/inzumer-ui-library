import { cva } from 'class-variance-authority';

export const skeletonStyles = cva('block animate-pulse bg-(--surface-secondary)', {
  variants: {
    shape: {
      rectangle: 'rounded-md',
      circle: 'rounded-full',
      text: 'rounded-sm',
    },
    animation: {
      pulse: 'animate-pulse',
      none: 'animate-none',
    },
  },
  defaultVariants: { shape: 'rectangle', animation: 'pulse' },
});
