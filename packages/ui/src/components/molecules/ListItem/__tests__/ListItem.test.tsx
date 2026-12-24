import { ListItem } from '@components';
import { render, screen } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';

describe('ListItem', () => {
  it('should render a link with title, subtitle, icon and chevron', () => {
    const { container } = render(
      <ListItem
        id="item-security"
        track="user.list.link.security"
        title="Security"
        subtitle="Password and passkeys"
        icon="lock"
        href="/user/security"
      />,
    );
    const link = screen.getByRole('link', { name: /Security/ });

    expect(link).toHaveAttribute('href', '/user/security');
    expect(link).toHaveAttribute('data-testid', 'item-security');
    expect(link).toHaveAttribute('data-track', 'user.list.link.security');
    expect(screen.getByText('Password and passkeys')).toBeInTheDocument();
    expect(container.querySelectorAll('svg')).toHaveLength(2);
  });

  it('should render a button that runs its action', async () => {
    const onClick = vi.fn();
    render(<ListItem title="Change profile" onClick={onClick} />);

    await userEvent.click(screen.getByRole('button', { name: 'Change profile' }));
    expect(onClick).toHaveBeenCalledOnce();
  });

  it('should render a static row without chevron', () => {
    const { container } = render(<ListItem title="Blood type" subtitle="0+" className="extra" />);

    expect(screen.queryByRole('link')).not.toBeInTheDocument();
    expect(screen.queryByRole('button')).not.toBeInTheDocument();
    expect(container.querySelector('svg')).toBeNull();
    expect(container.firstChild).toHaveClass('extra');
  });

  it('should use custom leading and trailing content', () => {
    render(
      <ListItem
        title="Ana"
        leading={<span>AN</span>}
        trailing={<span>Admin</span>}
        href="/user/family"
      />,
    );

    expect(screen.getByText('AN')).toBeInTheDocument();
    expect(screen.getByText('Admin')).toBeInTheDocument();
  });

  it('should line up the icon and the chevron with the title', () => {
    render(<ListItem title="Security" subtitle="Passkeys" icon="lock" href="/user/security" />);
    const link = screen.getByRole('link', { name: /Security/ });

    expect(link).toHaveClass('items-start');
    expect(screen.getByText('Security').parentElement).toHaveClass('pt-2');
    expect(link.lastElementChild).toHaveClass('h-10', 'items-center');
  });

  it('should line up the chevron with the title when there is no icon', () => {
    render(<ListItem title="Allergies" subtitle="Penicillin" href="/history/allergies" />);
    const link = screen.getByRole('link', { name: /Allergies/ });

    expect(link).toHaveClass('items-start');
    expect(screen.getByText('Allergies').parentElement).not.toHaveClass('pt-2');
    expect(link.lastElementChild).toHaveClass('h-6', 'items-center');
  });

  it('should center a row that only has a title', () => {
    render(<ListItem title="Allergies" href="/history/allergies" />);

    expect(screen.getByRole('link', { name: 'Allergies' })).toHaveClass('items-center');
  });
});
