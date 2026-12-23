import { TopBar } from '@components';
import { render, screen } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';

describe('TopBar', () => {
  it('should render the title as the page heading', () => {
    render(<TopBar title="Security" />);

    expect(screen.getByRole('heading', { level: 1, name: 'Security' })).toBeInTheDocument();
    expect(screen.queryByRole('link')).not.toBeInTheDocument();
    expect(screen.queryByRole('button')).not.toBeInTheDocument();
  });

  it('should render the title with another tag', () => {
    render(<TopBar title="Security" titleAs="h2" />);

    expect(screen.getByRole('heading', { level: 2, name: 'Security' })).toBeInTheDocument();
  });

  it('should render the back link with its id, test id and tracking name', () => {
    render(
      <TopBar
        title="Security"
        back={{ id: 'top-back', track: 'user.top.link.back', label: 'Back', href: '/user' }}
      />,
    );
    const back = screen.getByRole('link', { name: 'Back' });

    expect(back).toHaveAttribute('href', '/user');
    expect(back).toHaveAttribute('id', 'top-back');
    expect(back).toHaveAttribute('data-testid', 'top-back');
    expect(back).toHaveAttribute('data-track', 'user.top.link.back');
  });

  it('should run the back and action buttons', async () => {
    const onBack = vi.fn();
    const onAction = vi.fn();
    render(
      <TopBar
        title="Medication"
        back={{ label: 'Back', onClick: onBack }}
        action={{ label: 'Notifications', icon: 'notifications', onClick: onAction }}
      />,
    );

    await userEvent.click(screen.getByRole('button', { name: 'Back' }));
    await userEvent.click(screen.getByRole('button', { name: 'Notifications' }));
    expect(onBack).toHaveBeenCalledOnce();
    expect(onAction).toHaveBeenCalledOnce();
  });

  it('should keep the safe area and merge a custom className', () => {
    render(<TopBar title="Home" className="custom-class" />);
    const header = screen.getByRole('banner');

    expect(header).toHaveClass('custom-class', 'sticky');
    expect(header.className).toContain('safe-area-inset-top');
  });

  it('should wrap a long title instead of cutting it', () => {
    render(<TopBar title="A very long title" />);

    expect(screen.getByRole('heading')).toHaveClass('wrap-anywhere');
    expect(screen.getByRole('heading')).not.toHaveClass('truncate');
  });

  it('should blend with the screen without a bottom border', () => {
    render(<TopBar title="Home" />);

    expect(screen.getByRole('banner').className).not.toMatch(/\bborder/);
  });
});
