import { cn } from '@utils';
import type { VariantProps } from 'class-variance-authority';
import { forwardRef, type ButtonHTMLAttributes } from 'react';
import { buttonStyles } from './Button.styles';

export type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> &
  VariantProps<typeof buttonStyles> & {
    loading?: boolean;
  };

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ children, className, variant, size, fullWidth, rounded, loading = false, ...props }, ref) => {
    const classes = cn(buttonStyles({ variant, size, fullWidth, rounded }), className);

    return (
      <button
        ref={ref}
        className={classes}
        data-testid={props.id}
        {...props}
        {...(loading && { disabled: true, 'aria-busy': true })}
      >
        {children}
      </button>
    );
  },
);

Button.displayName = 'Button';
