import { idAttributes } from '@utils';
import { forwardRef, type HTMLAttributes, type ReactNode } from 'react';
import { Badge } from '@components/atoms/Badge';
import { Image } from '@components/atoms/Image';
import { RichText } from '@components/atoms/RichText';
import {
  showcaseActionsStyles,
  showcaseBadgeStyles,
  showcaseContentStyles,
  showcaseImageStyles,
  showcaseLinkStyles,
  showcaseScrimStyles,
  showcaseStyles,
  showcaseSubtitleStyles,
  showcaseTitleStyles,
  type ShowcaseStyleProps,
} from './Showcase.styles';

const SHOWCASE_BADGE_COLORS = {
  background: 'var(--showcase-badge-bg, rgb(255 255 255 / 0.92))',
  text: 'var(--showcase-badge-text, rgb(31 31 31))',
};

export type ShowcaseProps = Omit<HTMLAttributes<HTMLElement>, 'title'> &
  ShowcaseStyleProps & {
    src?: string;
    alt?: string;
    media?: ReactNode;
    title: ReactNode;
    subtitle?: ReactNode;
    headingLevel?: 'h2' | 'h3' | 'h4';
    href?: string;
    linkId?: string;
    linkTrack?: string;
    badge?: ReactNode;
    actions?: ReactNode;
  };

export const Showcase = forwardRef<HTMLElement, ShowcaseProps>(
  (
    {
      src,
      alt = '',
      media,
      title,
      subtitle,
      headingLevel = 'h3',
      href,
      linkId,
      linkTrack,
      badge,
      actions,
      aspect,
      border,
      elevation,
      radius,
      className,
      ...props
    },
    ref,
  ) => {
    return (
      <article
        ref={ref}
        className={showcaseStyles({ aspect, border, elevation, radius, className })}
        {...props}
      >
        {media ?? (src && <Image src={src} alt={alt} className={showcaseImageStyles} />)}
        <div aria-hidden="true" className={showcaseScrimStyles} />
        <div className={showcaseContentStyles}>
          {badge && (
            <Badge uppercase className={showcaseBadgeStyles} colors={SHOWCASE_BADGE_COLORS}>
              {badge}
            </Badge>
          )}
          <RichText as={headingLevel} variant="s1" className={showcaseTitleStyles}>
            {href ? (
              <a {...idAttributes(linkId, linkTrack)} href={href} className={showcaseLinkStyles}>
                {title}
              </a>
            ) : (
              title
            )}
          </RichText>
          {subtitle && (
            <RichText as="p" variant="p3" className={showcaseSubtitleStyles}>
              {subtitle}
            </RichText>
          )}
        </div>
        {actions && <div className={showcaseActionsStyles}>{actions}</div>}
      </article>
    );
  },
);

Showcase.displayName = 'Showcase';

export const MediaCard = Showcase;
export type MediaCardProps = ShowcaseProps;
