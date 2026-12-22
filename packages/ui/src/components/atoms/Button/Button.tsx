import { forwardRef, type ButtonHTMLAttributes } from 'react';
import { buttonStyles, type ButtonStyleProps } from './Button.styles';

export type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & ButtonStyleProps;

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      children,
      className,
      variant,
      size,
      fullWidth,
      rounded,
      disabled = false,
      loading = false,
      ...props
    },
    ref,
  ) => (
    <button
      ref={ref}
      className={buttonStyles({
        variant,
        size,
        fullWidth,
        rounded,
        disabled,
        loading,
        className,
      })}
      data-testid={props.id}
      {...props}
      disabled={disabled || loading}
      {...(loading && { 'aria-busy': true })}
    >
      {children}
    </button>
  ),
);

Button.displayName = 'Button';
