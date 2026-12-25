import { forwardRef, type AnchorHTMLAttributes, type ElementType } from 'react';
import { linkStyles, type LinkStyleProps } from './Link.styles';

export type LinkProps = AnchorHTMLAttributes<HTMLAnchorElement> &
  LinkStyleProps & {
    as?: ElementType;
    external?: boolean;
  };

export const Link = forwardRef<HTMLAnchorElement, LinkProps>(
  ({ as: Component = 'a', external, underline, className, target, rel, ...props }, ref) => {
    const isExternal = external ?? target === '_blank';

    return (
      <Component
        ref={ref}
        target={isExternal ? '_blank' : target}
        rel={isExternal ? 'noopener noreferrer' : rel}
        className={linkStyles({ underline, className })}
        data-testid={props.id}
        {...props}
      />
    );
  },
);

Link.displayName = 'Link';
