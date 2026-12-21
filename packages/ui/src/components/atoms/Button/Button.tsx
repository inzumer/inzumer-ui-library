import { useMergedRef } from '@hooks';
import { cn } from '@utils';
import type { VariantProps } from 'class-variance-authority';
import {
  Children,
  cloneElement,
  forwardRef,
  isValidElement,
  type ButtonHTMLAttributes,
  type HTMLAttributes,
  type ReactElement,
  type ReactNode,
  type Ref,
} from 'react';
import { buttonStyles } from './Button.styles';

type ChildProps = HTMLAttributes<HTMLElement> & {
  'data-testid'?: string | undefined;
  ref?: Ref<HTMLElement>;
};
type EventHandler = (...args: unknown[]) => void;

export type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> &
  VariantProps<typeof buttonStyles> & {
    asChild?: boolean;
    loading?: boolean;
  };

const getSingleChild = (children: ReactNode): ReactElement<ChildProps> | null => {
  const child = Children.toArray(children);

  if (child.length !== 1 || !isValidElement<ChildProps>(child[0])) {
    return null;
  }

  return child[0];
};

const getChildRef = (child: ReactElement<ChildProps>): Ref<HTMLElement> | undefined =>
  child.props.ref ?? (child as unknown as { ref?: Ref<HTMLElement> }).ref;

const isHandler = (key: string, value: unknown): value is EventHandler =>
  /^on[A-Z]/.test(key) && typeof value === 'function';

const mergeChildProps = (buttonProps: ChildProps, childProps: ChildProps): ChildProps => {
  const mergedProps: ChildProps = {
    ...buttonProps,
    ...childProps,
    className: cn(buttonProps.className, childProps.className),
    style: {
      ...buttonProps.style,
      ...childProps.style,
    },
  };

  const propsByName = mergedProps as ChildProps & Record<string, unknown>;

  for (const [key, buttonValue] of Object.entries(buttonProps)) {
    const childValue = childProps[key as keyof ChildProps];

    if (isHandler(key, buttonValue) && isHandler(key, childValue)) {
      propsByName[key] = (...args: unknown[]) => {
        childValue(...args);
        buttonValue(...args);
      };
    }
  }

  return mergedProps;
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant,
      size,
      fullWidth,
      rounded,
      asChild = false,
      loading = false,
      children,
      ...props
    },
    forwardedRef,
  ) => {
    const classes = cn(buttonStyles({ variant, size, fullWidth, rounded }), className);
    const child = asChild ? getSingleChild(children) : null;
    const childRef = child ? getChildRef(child) : undefined;
    const ref = useMergedRef(forwardedRef as Ref<HTMLElement>, childRef);

    if (!asChild) {
      return (
        <button
          ref={forwardedRef}
          className={classes}
          data-testid={props.id}
          {...props}
          {...(loading && { disabled: true, 'aria-busy': true })}
        >
          {children}
        </button>
      );
    }

    if (!child) {
      return null;
    }

    const buttonProps: ChildProps = {
      'data-testid': props.id,
      ...props,
      className: classes,
    };

    return cloneElement(child, {
      ...mergeChildProps(buttonProps, child.props),
      ref,
    });
  },
);

Button.displayName = 'Button';
