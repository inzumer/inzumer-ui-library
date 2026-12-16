import { Icon, RichText, type IconName } from '@components';
import { cn, idAttributes } from '@utils';
import { forwardRef, type ElementType, type HTMLAttributes } from 'react';
import { topBarButtonStyles, topBarStyles, topBarTitleStyles } from './TopBar.styles';

export interface TopBarButton {
  id?: string;
  track?: string;
  label: string;
  href?: string;
  onClick?: () => void;
}

export interface TopBarAction extends TopBarButton {
  icon: IconName;
}

export type TopBarProps = HTMLAttributes<HTMLElement> & {
  title: string;
  titleAs?: ElementType;
  back?: TopBarButton | undefined;
  action?: TopBarAction | undefined;
};

const TopBarIconButton = ({ id, track, label, href, onClick, icon }: TopBarAction) =>
  href ? (
    <a
      {...idAttributes(id, track)}
      href={href}
      aria-label={label}
      onClick={onClick}
      className={topBarButtonStyles}
    >
      <Icon name={icon} size="lg" />
    </a>
  ) : (
    <button
      type="button"
      {...idAttributes(id, track)}
      aria-label={label}
      onClick={onClick}
      className={topBarButtonStyles}
    >
      <Icon name={icon} size="lg" />
    </button>
  );

/** Top bar of an app screen: back button, the screen title and an optional icon action, pinned under the safe area. */
export const TopBar = forwardRef<HTMLElement, TopBarProps>(
  ({ title, titleAs = 'h1', back, action, className, ...props }, ref) => (
    <header ref={ref} className={cn(topBarStyles, className)} {...props}>
      {back && <TopBarIconButton {...back} icon="arrow-back" />}
      <RichText as={titleAs} variant="s1" className={topBarTitleStyles}>
        {title}
      </RichText>
      {action && <TopBarIconButton {...action} />}
    </header>
  ),
);

TopBar.displayName = 'TopBar';
