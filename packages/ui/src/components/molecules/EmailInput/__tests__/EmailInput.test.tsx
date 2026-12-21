import { EmailInput } from '@components';
import { render, screen } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import { useState } from 'react';
import { describe, expect, it } from 'vitest';

const Harness = ({ domains, rounded = false }: { domains?: string[]; rounded?: boolean }) => {
  const [value, setValue] = useState('');

  return (
    <EmailInput
      label="Email"
      value={value}
      onChange={setValue}
      rounded={rounded}
      {...(domains ? { domains } : {})}
    />
  );
};

describe('EmailInput', () => {
  it('shows matching email suggestions after the domain prefix is typed', async () => {
    const user = userEvent.setup();
    render(<Harness />);

    await user.type(screen.getByRole('combobox', { name: 'Email' }), 'ana@gm');

    expect(screen.getByRole('listbox', { name: 'Email suggestions' })).toBeVisible();
    expect(screen.getByRole('option', { name: 'ana@gmail.com' })).toBeInTheDocument();
  });

  it('selects the active suggestion with the keyboard', async () => {
    const user = userEvent.setup();
    render(<Harness />);
    const input = screen.getByRole('combobox', { name: 'Email' });

    await user.type(input, 'ana@gm');
    await user.keyboard('{ArrowDown}{Enter}');

    expect(input).toHaveValue('ana@gmail.com');
    expect(input).toHaveAttribute('aria-expanded', 'false');
  });

  it('selects a suggestion with a pointer', async () => {
    const user = userEvent.setup();
    render(<Harness />);
    const input = screen.getByRole('combobox', { name: 'Email' });

    await user.type(input, 'ana@gm');
    await user.click(screen.getByRole('option', { name: 'ana@gmail.com' }));

    expect(input).toHaveValue('ana@gmail.com');
    expect(input).toHaveAttribute('aria-expanded', 'false');
  });

  it('supports custom domains and the shared rounded style', async () => {
    const user = userEvent.setup();
    render(<Harness domains={['company.com']} rounded />);
    const input = screen.getByRole('combobox', { name: 'Email' });

    await user.type(input, 'ana@co');

    expect(input).toHaveClass('rounded-full');
    expect(screen.getByText('Email')).toHaveClass('px-3');
    expect(screen.getByRole('option', { name: 'ana@company.com' })).toBeInTheDocument();
  });

  it('closes the suggestion list with Escape', async () => {
    const user = userEvent.setup();
    render(<Harness />);
    const input = screen.getByRole('combobox', { name: 'Email' });

    await user.type(input, 'ana@gm');
    await user.keyboard('{Escape}');

    expect(input).toHaveAttribute('aria-expanded', 'false');
  });

  it('clears the active descendant if the controlled value narrows suggestions', async () => {
    const user = userEvent.setup();
    const { rerender } = render(<EmailInput label="Email" value="ana@" onChange={() => {}} />);
    const input = screen.getByRole('combobox', { name: 'Email' });

    await user.click(input);
    await user.keyboard('{ArrowDown}{ArrowDown}{ArrowDown}{ArrowDown}');
    expect(input.getAttribute('aria-activedescendant')).toMatch(/-option-3$/);

    rerender(<EmailInput label="Email" value="ana@gm" onChange={() => {}} />);

    expect(input).not.toHaveAttribute('aria-activedescendant');
    expect(screen.getByRole('option', { name: 'ana@gmail.com' })).toHaveAttribute(
      'aria-selected',
      'false',
    );
  });
});
