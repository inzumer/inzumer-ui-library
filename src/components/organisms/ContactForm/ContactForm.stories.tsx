import { sharedArgTypes } from '@/test/sharedArgTypes';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn, userEvent, within } from 'storybook/test';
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
  argTypes: {
    ...sharedArgTypes('className'),
    labels: { description: 'Every text of the form.' },
    reasons: { description: 'Options for the reason.' },
    category: { description: 'Extra selector before the reason.' },
    email: { description: 'Address that receives the message.' },
    titleAs: { description: 'HTML tag of the title.' },
    submitId: { description: '`id` and `data-testid` of the send button.' },
    submitTrack: { description: '`data-track` of the send button.' },
    fieldTracks: { description: '`data-track` of each field.' },
    onSend: { description: 'Runs with the `mailto:` address.' },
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
    onSend: fn(),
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
