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
  reasonError: 'Choose why you write',
  message: 'Message',
  hint: 'We answer in two days.',
  submit: 'Send message',
};

const reasons = [
  { value: 'support', label: 'Support', email: 'help@example.com' },
  { value: 'press', label: 'Press' },
];

const fill = async (reason?: string) => {
  const user = userEvent.setup();

  await user.type(screen.getByLabelText('Name'), 'Ana');
  await user.type(screen.getByLabelText('Email'), 'ana@example.com');
  if (reason) {
    await user.click(screen.getByRole('combobox', { name: /Reason/ }));
    await user.click(screen.getByRole('option', { name: reason }));
  }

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

    await fill('Support');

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

    await fill('Press');

    expect(screen.getByRole('heading', { level: 3 })).toBeInTheDocument();
    expect(onSend.mock.calls[0]?.[0]).toMatch(/^mailto:hi@example\.com\?subject=Press/);
  });

  it('should ask for a reason before opening the mail', async () => {
    const onSend = vi.fn();
    render(
      <ContactForm labels={labels} reasons={reasons} email="hi@example.com" onSend={onSend} />,
    );
    const reason = screen.getByRole('combobox', { name: /Reason/ });

    expect(reason).toHaveTextContent('Choose a reason');
    expect(reason).toHaveAttribute('aria-required', 'true');

    await fill();

    expect(onSend).not.toHaveBeenCalled();
    expect(reason).toHaveFocus();
    expect(reason).toHaveAttribute('aria-invalid', 'true');
    expect(screen.getByRole('alert')).toHaveTextContent('Choose why you write');

    await userEvent.setup().keyboard('{Enter}{Enter}');

    expect(reason).toHaveTextContent('Support');
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
  });

  it('should ask for the category first and add it to the subject', async () => {
    const onSend = vi.fn();
    const user = userEvent.setup();
    render(
      <ContactForm
        labels={labels}
        reasons={reasons}
        category={{
          label: 'Sign up as',
          placeholder: 'Choose an option',
          error: 'Choose how you sign up',
          options: [
            { value: 'clinic', label: 'Clinic', track: 'category-clinic' },
            { value: 'doctor', label: 'Doctor' },
          ],
        }}
        fieldTracks={{ category: 'field-category' }}
        email="hi@example.com"
        onSend={onSend}
      />,
    );
    const category = screen.getByRole('combobox', { name: /Sign up as/ });

    expect(category).toHaveAttribute('data-track', 'field-category');

    await fill('Support');

    expect(onSend).not.toHaveBeenCalled();
    expect(category).toHaveFocus();
    expect(screen.getByRole('alert')).toHaveTextContent('Choose how you sign up');

    await user.click(category);
    await user.click(screen.getByRole('option', { name: 'Clinic' }));
    await user.click(screen.getByRole('button', { name: 'Send message' }));

    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
    expect(onSend).toHaveBeenCalledWith(
      'mailto:help@example.com?subject=Support%20%C2%B7%20Clinic%20%C2%B7%20Ana&body=Hola%20equipo%0A%0AAna%20%C2%B7%20ana%40example.com',
    );
  });
});
