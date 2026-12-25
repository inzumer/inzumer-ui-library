import { forwardRef, type AnchorHTMLAttributes, type ReactNode } from 'react';
import { iconLinkStyles, type IconLinkStyleProps } from './IconLink.styles';

export type IconLinkProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'children'> &
  IconLinkStyleProps & {
    href: string;
    label: string;
    icon: ReactNode;
    external?: boolean;
  };

export const IconLink = forwardRef<HTMLAnchorElement, IconLinkProps>(
  ({ label, icon, size, variant, external, className, target, rel, ...props }, ref) => (
    <a
      ref={ref}
      aria-label={label}
      title={label}
      target={external ? '_blank' : target}
      rel={external ? 'noopener noreferrer' : rel}
      className={iconLinkStyles({ size, variant, className })}
      data-testid={props.id}
      {...props}
    >
      {icon}
    </a>
  ),
);

IconLink.displayName = 'IconLink';
