import type { ReactNode } from 'react';
import { IconLink, type IconLinkProps } from '@components/atoms/IconLink';
import { socialLinksStyles, type SocialLinksStyleProps } from './SocialLinks.styles';

export interface SocialLink {
  id?: string;
  track?: string;
  href: string;
  label: string;
  icon: ReactNode;
}

export interface SocialLinksProps
  extends Pick<IconLinkProps, 'size' | 'variant'>, SocialLinksStyleProps {
  links: SocialLink[];
  label?: string;
  className?: string;
}

export const SocialLinks = ({
  links,
  align,
  label = 'Social networks',
  size,
  variant,
  className,
}: SocialLinksProps) => (
  <ul aria-label={label} className={socialLinksStyles({ align, className })}>
    {links.map(({ track, ...link }) => (
      <li key={link.href}>
        <IconLink {...link} data-track={track} size={size} variant={variant} external />
      </li>
    ))}
  </ul>
);
