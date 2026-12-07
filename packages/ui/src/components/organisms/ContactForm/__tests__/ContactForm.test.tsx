import { ContactForm } from '@components';
import { render, screen } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';

const labels = {
  title: 'Write to us',
  name: 'Name',
  email: 'Email',
  reason: 'Reason',
  reasonPlaceholder: 'Choose a reason',
  message: 'Message',
  hint: 'We answer in two days.',
  submit: 'Send message',
};

const reasons = [
  { value: 'support', label: 'Support', email: 'help@example.com' },
  { value: 'press', label: 'Press' },
];

const fill = async (reason: string) => {
  const user = userEvent.setup();

  await user.type(screen.getByLabelText('Name'), 'Ana');
  await user.type(screen.getByLabelText('Email'), 'ana@example.com');
  await user.selectOptions(screen.getByLabelText('Reason'), reason);
  await user.type(screen.getByLabelText('Message'), 'Hola equipo');
  await user.click(screen.getByRole('button', { name: 'Send message' }));
};

describe('ContactForm', () => {
  it('should name the form by its title and track the submit button', () => {
    render(
      <ContactForm labels={labels} reasons={reasons} email="hi@example.com" submitId="btn-send" />,
    );

    expect(screen.getByRole('form', { name: 'Write to us' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 2, name: 'Write to us' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Send message' })).toHaveAttribute('id', 'btn-send');
  });

  it('should open a mail to the team of the chosen reason', async () => {
    const onSend = vi.fn();
    render(
      <ContactForm labels={labels} reasons={reasons} email="hi@example.com" onSend={onSend} />,
    );

    await fill('support');

    expect(onSend).toHaveBeenCalledWith(
      'mailto:help@example.com?subject=Support%20%C2%B7%20Ana&body=Hola%20equipo%0A%0AAna%20%C2%B7%20ana%40example.com',
    );
  });

  it('should fall back to the general address', async () => {
    const onSend = vi.fn();
    render(
      <ContactForm
        labels={labels}
        reasons={reasons}
        email="hi@example.com"
        titleAs="h3"
        onSend={onSend}
      />,
    );

    await fill('press');

    expect(screen.getByRole('heading', { level: 3 })).toBeInTheDocument();
    expect(onSend.mock.calls[0]?.[0]).toMatch(/^mailto:hi@example\.com\?subject=Press/);
  });
});
