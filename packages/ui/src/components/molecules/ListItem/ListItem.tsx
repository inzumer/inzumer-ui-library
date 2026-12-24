import { Icon, RichText, type IconName } from '@components';
import { cn, idAttributes } from '@utils';
import type { ReactNode } from 'react';
import {
  listItemIconStyles,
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

/** A row of a list: optional icon in a tinted circle, title, subtitle and a trailing chevron when it opens something. The icon starts at the height of the title and the chevron sits on its first line. */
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
  const classes = cn(
    listItemStyles,
    subtitle ? 'items-start' : 'items-center',
    interactive && listItemInteractiveStyles,
    className,
  );
  const end = trailing ?? (interactive && <Icon name="chevron-right" size="lg" />);
  const start =
    leading ??
    (icon && (
      <span className={listItemIconStyles}>
        <Icon name={icon} size="lg" />
      </span>
    ));
  const content = (
    <>
      {start && (
        <span className={cn(listItemLeadingStyles, Boolean(subtitle) && 'mt-1.5')}>{start}</span>
      )}
      <span className={listItemTextStyles}>
        <RichText as="span" variant="s2" className={listItemTitleStyles}>
          {title}
        </RichText>
        {subtitle && (
          <RichText as="span" variant="s3" className={listItemSubtitleStyles}>
            {subtitle}
          </RichText>
        )}
      </span>
      {end && <span className={listItemTrailingStyles}>{end}</span>}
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
