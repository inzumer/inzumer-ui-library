import { Icon, RichText, type IconName } from '@components';
import { cn, idAttributes } from '@utils';
import type { ReactNode } from 'react';
import {
  listItemInteractiveStyles,
  listItemLeadingStyles,
  listItemStyles,
  listItemSubtitleStyles,
  listItemTextStyles,
  listItemTitleStyles,
  listItemTrailingStyles,
} from './ListItem.styles';

export interface ListItemProps {
  id?: string;
  track?: string;
  title: string;
  subtitle?: ReactNode;
  icon?: IconName;
  leading?: ReactNode;
  trailing?: ReactNode;
  href?: string;
  onClick?: () => void;
  className?: string;
}

/** A row of a list: optional icon in a tinted circle, title, subtitle and a trailing chevron when it opens something. The icon and the chevron line up with the first line of the title. */
export const ListItem = ({
  id,
  track,
  title,
  subtitle,
  icon,
  leading,
  trailing,
  href,
  onClick,
  className,
}: ListItemProps) => {
  const interactive = Boolean(href ?? onClick);
  const hasLeading = Boolean(leading ?? icon);
  const hasFirstLine = hasLeading || Boolean(subtitle);
  const classes = cn(
    listItemStyles,
    hasFirstLine ? 'items-start' : 'items-center',
    interactive && listItemInteractiveStyles,
    className,
  );
  const end = trailing ?? (interactive && <Icon name="chevron-right" size="lg" />);
  const content = (
    <>
      {leading ??
        (icon && (
          <span className={listItemLeadingStyles}>
            <Icon name={icon} size="lg" />
          </span>
        ))}
      <span className={cn(listItemTextStyles, hasLeading && 'pt-2')}>
        <RichText as="span" variant="s2" className={listItemTitleStyles}>
          {title}
        </RichText>
        {subtitle && (
          <RichText as="span" variant="s3" className={listItemSubtitleStyles}>
            {subtitle}
          </RichText>
        )}
      </span>
      {end && (
        <span className={cn(listItemTrailingStyles, hasLeading ? 'h-10' : 'h-6')}>{end}</span>
      )}
    </>
  );

  if (href) {
    return (
      <a {...idAttributes(id, track)} href={href} onClick={onClick} className={classes}>
        {content}
      </a>
    );
  }

  if (onClick) {
    return (
      <button type="button" {...idAttributes(id, track)} onClick={onClick} className={classes}>
        {content}
      </button>
    );
  }

  return (
    <div {...idAttributes(id, track)} className={classes}>
      {content}
    </div>
  );
};
