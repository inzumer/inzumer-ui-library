import { Icon, type IconName } from '@components';
import { cn, idAttributes } from '@utils';
import { forwardRef, type HTMLAttributes } from 'react';
import {
  tabBarActionStyles,
  tabBarItemStyles,
  tabBarListStyles,
  tabBarStyles,
} from './TabBar.styles';

export interface TabBarItem {
  id?: string;
  track?: string;
  href: string;
  label: string;
  icon: IconName;
  currentIcon?: IconName;
  current?: boolean;
}

export interface TabBarAction {
  id?: string;
  track?: string;
  label: string;
  icon: IconName;
  href?: string;
  onClick?: () => void;
}

export type TabBarProps = HTMLAttributes<HTMLElement> & {
  label: string;
  items: TabBarItem[];
  action?: TabBarAction | undefined;
};

const TabBarLink = ({ id, track, href, label, icon, currentIcon, current }: TabBarItem) => (
  <li>
    <a
      {...idAttributes(id, track)}
      href={href}
      aria-label={label}
      aria-current={current ? 'page' : undefined}
      className={tabBarItemStyles}
    >
      <Icon name={current && currentIcon ? currentIcon : icon} size="lg" />
    </a>
  </li>
);

const TabBarActionButton = ({ id, track, label, icon, href, onClick }: TabBarAction) => {
  const content = <Icon name={icon} size="lg" />;

  return (
    <li>
      {href ? (
        <a
          {...idAttributes(id, track)}
          href={href}
          aria-label={label}
          onClick={onClick}
          className={tabBarActionStyles}
        >
          {content}
        </a>
      ) : (
        <button
          type="button"
          {...idAttributes(id, track)}
          aria-label={label}
          onClick={onClick}
          className={tabBarActionStyles}
        >
          {content}
        </button>
      )}
    </li>
  );
};

/** Bottom navigation for the apps: icon tabs in a floating pill, with an optional main action in the middle. */
export const TabBar = forwardRef<HTMLElement, TabBarProps>(
  ({ label, items, action, className, ...props }, ref) => {
    const middle = Math.ceil(items.length / 2);

    return (
      <nav ref={ref} aria-label={label} className={cn(tabBarStyles, className)} {...props}>
        <ul className={tabBarListStyles}>
          {items.slice(0, middle).map((item) => (
            <TabBarLink key={item.href} {...item} />
          ))}
          {action && <TabBarActionButton {...action} />}
          {items.slice(middle).map((item) => (
            <TabBarLink key={item.href} {...item} />
          ))}
        </ul>
      </nav>
    );
  },
);

TabBar.displayName = 'TabBar';
