import { Drawer, MenuTwoLinesIcon } from '@components';
import { cn, idAttributes } from '@utils';
import type { VariantProps } from 'class-variance-authority';
import { useState, type ReactNode } from 'react';
import {
  navbarLinkStyles,
  navbarListStyles,
  navbarMenuButtonStyles,
  navbarMenuLinkStyles,
  navbarStyles,
} from './Navbar.styles';

export interface NavbarLink {
  id?: string;
  track?: string;
  href: string;
  label: string;
  current?: boolean;
}

export interface NavbarMenu {
  label: string;
  closeLabel: string;
  title?: string;
  id?: string;
  track?: string;
  closeTrack?: string;
  linkTrack?: (track: string) => string;
  className?: string;
}

export interface NavbarProps extends VariantProps<typeof navbarListStyles> {
  brand?: ReactNode;
  links: NavbarLink[];
  actions?: ReactNode;
  label?: string;
  menu?: NavbarMenu;
  menuContent?: ReactNode;
  className?: string;
}

/** Top navigation: brand, links aligned to a side or centered, and actions. With `menu`, small screens get a hamburger that opens the links in a full-screen `Drawer`; without it the links scroll sideways. */
export const Navbar = ({
  brand,
  links,
  align,
  actions,
  label = 'Main',
  menu,
  menuContent,
  className,
}: NavbarProps) => {
  const [open, setOpen] = useState(false);
  const collapsible = menu !== undefined;
  const close = () => setOpen(false);

  return (
    <header className={cn(navbarStyles, className)}>
      {brand && <div className="shrink-0">{brand}</div>}
      <nav aria-label={label} className={cn('min-w-0 flex-1', collapsible && 'max-md:hidden')}>
        <ul className={navbarListStyles({ align })}>
          {links.map(({ id, track, href, label: text, current }) => (
            <li key={href}>
              <a
                {...idAttributes(id, track)}
                href={href}
                aria-current={current ? 'page' : undefined}
                className={navbarLinkStyles}
              >
                {text}
              </a>
            </li>
          ))}
        </ul>
      </nav>
      {actions && (
        <div className={cn('flex shrink-0 items-center gap-2', collapsible && 'max-md:hidden')}>
          {actions}
        </div>
      )}
      {menu && (
        <>
          <button
            {...idAttributes(menu.id, menu.track)}
            type="button"
            aria-label={menu.label}
            aria-expanded={open}
            onClick={() => setOpen(true)}
            className={navbarMenuButtonStyles}
          >
            <MenuTwoLinesIcon className="size-6" />
          </button>
          <Drawer
            open={open}
            onClose={close}
            size="full"
            title={menu.title ?? label}
            titleClassName="sr-only"
            closeLabel={menu.closeLabel}
            {...(menu.closeTrack && { closeTrack: menu.closeTrack })}
            className={menu.className}
          >
            <nav aria-label={label} className="flex flex-col items-end gap-6 text-end">
              <ul className="flex flex-col items-end">
                {links.map(({ id, track, href, label: text, current }) => (
                  <li key={href}>
                    <a
                      {...idAttributes(
                        id && `${id}-menu`,
                        track && (menu.linkTrack?.(track) ?? track),
                      )}
                      href={href}
                      aria-current={current ? 'page' : undefined}
                      onClick={close}
                      className={navbarMenuLinkStyles}
                    >
                      {text}
                    </a>
                  </li>
                ))}
              </ul>
              {menuContent}
            </nav>
          </Drawer>
        </>
      )}
    </header>
  );
};
