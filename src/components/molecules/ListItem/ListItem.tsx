import { cn, idAttributes, type SurfaceProps } from '@utils';
import type { ReactNode } from 'react';
import { Icon } from '@components/atoms/Icon';
import { iconStyles } from '@components/atoms/Icon/Icon.styles';
import { ChevronRightIcon, type IconName } from '@components/atoms/Icons';
import { RichText } from '@components/atoms/RichText';
import {
  listItemIconStyles,
  listItemLeadingStyles,
  listItemStyles,
  listItemSubtitleStyles,
  listItemTextStyles,
  listItemTitleStyles,
  listItemTrailingStyles,
  type ListItemTrailingAlign,
} from './ListItem.styles';

export interface ListItemProps extends SurfaceProps {
  id?: string;
  track?: string;
  title: string;
  subtitle?: ReactNode;
  icon?: IconName;
  leading?: ReactNode;
  trailing?: ReactNode;
  trailingAlign?: ListItemTrailingAlign;
  href?: string;
  onClick?: () => void;
  className?: string;
}

export const ListItem = ({
  id,
  track,
  title,
  subtitle,
  icon,
  leading,
  trailing,
  trailingAlign = 'title',
  href,
  onClick,
  border,
  elevation,
  radius,
  background,
  className,
}: ListItemProps) => {
  const interactive = Boolean(href ?? onClick);
  const classes = listItemStyles({
    centered: !subtitle,
    interactive,
    border,
    elevation,
    radius,
    background,
    className,
  });
  const end =
    trailing ?? (interactive && <ChevronRightIcon className={iconStyles({ size: 'lg' })} />);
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
      {end && <span className={listItemTrailingStyles({ align: trailingAlign })}>{end}</span>}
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
