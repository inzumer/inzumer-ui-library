import { Drawer, Icon, MenuTwoLinesIcon } from '@components';
import { useDismissableLayer } from '@hooks';
import { cn, idAttributes } from '@utils';
import type { VariantProps } from 'class-variance-authority';
import { useCallback, useId, useRef, useState, type ReactNode } from 'react';
import {
  navbarGroupLabelStyles,
  navbarLinkStyles,
  navbarListStyles,
  navbarMenuButtonStyles,
  navbarMenuLinkStyles,
  navbarPanelLinkStyles,
  navbarPanelStyles,
  navbarStyles,
} from './Navbar.styles';

export interface NavbarLinkItem {
  id?: string;
  track?: string;
  href: string;
  label: string;
  current?: boolean;
}

export interface NavbarLinkGroup {
  id?: string;
  track?: string;
  label: string;
  items: NavbarLinkItem[];
}

export type NavbarLink = NavbarLinkItem | NavbarLinkGroup;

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

const isGroup = (link: NavbarLink): link is NavbarLinkGroup => 'items' in link;

/** A navbar entry that opens a panel with more links below its button; Escape, a click outside or choosing a link closes it. */
const NavbarGroup = ({ id, track, label, items }: NavbarLinkGroup) => {
  const panelId = useId();
  const wrapperRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const [position, setPosition] = useState<{ top: number; right: number } | null>(null);
  const close = useCallback(() => setPosition(null), []);

  const dismiss = useCallback(() => {
    if (wrapperRef.current?.contains(document.activeElement)) {
      buttonRef.current?.focus();
    }

    close();
  }, [close]);

  useDismissableLayer(position !== null, dismiss, wrapperRef);

  const toggle = () => {
    if (position) {
      close();

      return;
    }

    const rect = buttonRef.current?.getBoundingClientRect();

    if (!rect) {
      return;
    }

    setPosition({ top: rect.bottom + 8, right: window.innerWidth - rect.right });
  };

  return (
    <div ref={wrapperRef}>
      <button
        ref={buttonRef}
        {...idAttributes(id, track)}
        type="button"
        aria-expanded={position !== null}
        aria-controls={panelId}
        onClick={toggle}
        className={cn(navbarLinkStyles, 'gap-1')}
      >
        {label}
        <Icon
          name="expand-more"
          size="sm"
          className={cn(
            'transition-transform motion-reduce:transition-none',
            position && 'rotate-180',
          )}
        />
      </button>
      <ul
        id={panelId}
        hidden={!position}
        style={position ?? undefined}
        className={navbarPanelStyles}
      >
        {items.map((item) => (
          <li key={item.href}>
            <a
              {...idAttributes(item.id, item.track)}
              href={item.href}
              aria-current={item.current ? 'page' : undefined}
              onClick={close}
              className={navbarPanelLinkStyles}
            >
              {item.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
};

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
          {links.map((link) => (
            <li key={link.label}>
              {isGroup(link) ? (
                <NavbarGroup {...link} />
              ) : (
                <a
                  {...idAttributes(link.id, link.track)}
                  href={link.href}
                  aria-current={link.current ? 'page' : undefined}
                  className={navbarLinkStyles}
                >
                  {link.label}
                </a>
              )}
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
                {links.map((link) => {
                  const menuLink = ({ id, track, href, label: text, current }: NavbarLinkItem) => (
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
                  );

                  return (
                    <li key={link.label}>
                      {isGroup(link) ? (
                        <>
                          <span className={navbarGroupLabelStyles}>{link.label}</span>
                          <ul className="flex flex-col items-end">
                            {link.items.map((item) => (
                              <li key={item.href}>{menuLink(item)}</li>
                            ))}
                          </ul>
                        </>
                      ) : (
                        menuLink(link)
                      )}
                    </li>
                  );
                })}
              </ul>
              {menuContent}
            </nav>
          </Drawer>
        </>
      )}
    </header>
  );
};
