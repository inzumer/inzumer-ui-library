import { TabBar, type TabBarItem } from '@components';
import { render, screen } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';

const history: TabBarItem = { href: '/history', label: 'History', icon: 'history' };

const items: TabBarItem[] = [
  {
    id: 'tab-home',
    track: 'home.tabbar.link.inicio',
    href: '/',
    label: 'Home',
    icon: 'home',
    currentIcon: 'home-filled',
    current: true,
  },
  history,
  { href: '/notifications', label: 'Notifications', icon: 'notifications' },
  { href: '/user', label: 'User', icon: 'person', currentIcon: 'person-filled' },
];

describe('TabBar', () => {
  it('renders a named navigation with one labelled link per item', () => {
    render(<TabBar label="Main" items={items} />);

    expect(screen.getByRole('navigation', { name: 'Main' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'History' })).toHaveAttribute('href', '/history');
    expect(screen.getAllByRole('link')).toHaveLength(4);
    expect(screen.getByText('Notifications')).toBeVisible();
  });

  it('marks the current item and draws its current icon', () => {
    render(<TabBar label="Main" items={items} />);
    const home = screen.getByRole('link', { name: 'Home' });

    expect(home).toHaveAttribute('aria-current', 'page');
    expect(screen.getByRole('link', { name: 'User' })).not.toHaveAttribute('aria-current');
    expect(home.innerHTML).toContain('M160-120v-480');
  });

  it('keeps the regular icon on a current item without a current icon', () => {
    render(<TabBar label="Main" items={[{ ...history, current: true }]} />);

    expect(screen.getByRole('link', { name: 'History' }).innerHTML).toContain('M477-120');
  });

  it('gives each item its id, test id and tracking name', () => {
    render(<TabBar label="Main" items={items} />);
    const home = screen.getByRole('link', { name: 'Home' });

    expect(home).toHaveAttribute('id', 'tab-home');
    expect(home).toHaveAttribute('data-testid', 'tab-home');
    expect(home).toHaveAttribute('data-track', 'home.tabbar.link.inicio');
  });

  it('places the action button beside the tabs and runs it', async () => {
    const onClick = vi.fn();
    render(
      <TabBar
        label="Main"
        items={items}
        action={{
          id: 'tab-add',
          track: 'home.tabbar.button.agregar',
          label: 'Add',
          icon: 'add',
          onClick,
        }}
      />,
    );
    const action = screen.getByRole('button', { name: 'Add' });

    expect(screen.getAllByRole('listitem')).toHaveLength(4);
    expect(action.closest('li')).toBeNull();
    expect(screen.getByRole('list').nextElementSibling).toBe(action);
    expect(action).toHaveAttribute('data-testid', 'tab-add');
    expect(action).toHaveAttribute('data-track', 'home.tabbar.button.agregar');
    await userEvent.click(action);
    expect(onClick).toHaveBeenCalledOnce();
  });

  it('renders the action as a link when it has an href', () => {
    render(
      <TabBar label="Main" items={items} action={{ label: 'Add', icon: 'add', href: '/new' }} />,
    );

    expect(screen.getByRole('link', { name: 'Add' })).toHaveAttribute('href', '/new');
  });

  it('keeps the safe area and merges a custom className', () => {
    render(<TabBar label="Main" items={items} className="custom-class" />);
    const nav = screen.getByRole('navigation');

    expect(nav).toHaveClass('custom-class', 'fixed');
    expect(nav.className).toContain('safe-area-inset-bottom');
  });
});
