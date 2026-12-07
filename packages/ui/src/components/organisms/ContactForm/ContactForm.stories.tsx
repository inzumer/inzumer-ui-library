import type { Meta, StoryObj } from '@storybook/react';
import { expect, userEvent, within } from '@storybook/test';
import { ContactForm } from './ContactForm';
import readme from './README.md?raw';

const meta = {
  title: 'Organisms/ContactForm',
  component: ContactForm,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: readme.replace(/^#[^\n]*\n+/, ''),
      },
    },
  },
  args: {
    labels: {
      title: 'Escribinos',
      name: 'Nombre',
      email: 'Email',
      reason: 'Motivo',
      reasonPlaceholder: 'Elegí un motivo',
      reasonError: 'Elegí por qué nos escribís',
      message: 'Mensaje',
      hint: 'Respondemos en dos días hábiles.',
      submit: 'Enviar mensaje',
    },
    reasons: [
      { value: 'support', label: 'Soporte', email: 'soporte@example.com' },
      { value: 'press', label: 'Prensa' },
    ],
    email: 'hola@example.com',
    onSend: () => {},
    className: 'max-w-md',
  },
} satisfies Meta<typeof ContactForm>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await userEvent.type(canvas.getByLabelText('Nombre'), 'Ana');
    await userEvent.type(canvas.getByLabelText('Email'), 'ana@example.com');
    await userEvent.click(canvas.getByRole('combobox', { name: /Motivo/ }));
    await userEvent.click(canvas.getByRole('option', { name: 'Soporte' }));
    await userEvent.type(canvas.getByLabelText('Mensaje'), 'Hola');
    await expect(canvas.getByRole('form', { name: 'Escribinos' })).toBeValid();
  },
};

export const WithCategory: Story = {
  args: {
    labels: {
      title: 'Sumate a la beta',
      name: 'Nombre',
      email: 'Email',
      reason: 'Motivo',
      reasonPlaceholder: 'Elegí un motivo',
      reasonError: 'Elegí por qué nos escribís',
      message: 'Mensaje',
      submit: 'Quiero sumarme',
    },
    category: {
      label: 'Tipo de registro',
      placeholder: 'Elegí una opción',
      error: 'Elegí cómo te registrás',
      options: [
        { value: 'person', label: 'Persona' },
        { value: 'clinic', label: 'Clínica' },
        { value: 'doctor', label: 'Médico particular' },
      ],
    },
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await userEvent.click(canvas.getByRole('combobox', { name: /Tipo de registro/ }));
    await userEvent.click(canvas.getByRole('option', { name: 'Clínica' }));
    await expect(canvas.getByRole('combobox', { name: /Tipo de registro/ })).toHaveTextContent(
      'Clínica',
    );
  },
};
