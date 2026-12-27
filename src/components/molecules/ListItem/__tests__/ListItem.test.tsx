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

  it('should start the icon at the title and keep the chevron on its first line', () => {
    render(<ListItem title="Security" subtitle="Passkeys" icon="lock" href="/user/security" />);
    const link = screen.getByRole('link', { name: /Security/ });

    expect(link).toHaveClass('items-start');
    expect(link.firstElementChild).toHaveClass('mt-1.5');
    expect(link.lastElementChild).toHaveClass('h-6', 'items-center');
  });

  it('should line up the chevron with the title when there is no icon', () => {
    render(<ListItem title="Allergies" subtitle="Penicillin" href="/history/allergies" />);
    const link = screen.getByRole('link', { name: /Allergies/ });

    expect(link).toHaveClass('items-start');
    expect(link.lastElementChild).toHaveClass('h-6', 'items-center');
  });

  it('should center the trailing content in the row only when asked to', () => {
    const { container, rerender } = render(
      <ListItem title="Seven days" subtitle="For a treatment" trailing={<span>Chosen</span>} />,
    );
    const trailing = () => container.firstElementChild?.lastElementChild;

    expect(trailing()).not.toHaveClass('self-center');

    rerender(
      <ListItem
        title="Seven days"
        subtitle="For a treatment"
        trailing={<span>Chosen</span>}
        trailingAlign="center"
      />,
    );

    expect(trailing()).toHaveClass('self-center');
  });

  it('should draw the chevron in the color of the icon', () => {
    const { container } = render(<ListItem title="Security" icon="lock" href="/user/security" />);
    const color = 'text-[rgb(var(--color-primary-700))]';

    expect(container.querySelector('a > span:first-child > span')).toHaveClass(color);
    expect(container.querySelector('a > span:last-child > svg')).toHaveClass(color);
  });

  it('should center a row that only has a title', () => {
    render(<ListItem title="Allergies" icon="allergies" href="/history/allergies" />);
    const link = screen.getByRole('link', { name: 'Allergies' });

    expect(link).toHaveClass('items-center');
    expect(link.firstElementChild).not.toHaveClass('mt-1.5');
  });

  it('should draw the focus ring inside when its corners are square', () => {
    render(<ListItem title="Security" href="/user/security" radius="none" />);

    expect(screen.getByRole('link')).toHaveClass('focus-ring--inset');
  });

  it('should keep the hover visible over a tertiary background', () => {
    render(<ListItem title="Security" href="/user/security" background="tertiary" />);

    expect(screen.getByRole('link')).toHaveClass('hover:bg-(--surface-secondary)');
  });
});
