import type { Meta, StoryObj } from '@storybook/react';
import { expect, userEvent, within } from '@storybook/test';
import { useState } from 'react';
import { DateInput, type DateInputProps } from './DateInput';
import readme from './README.md?raw';

const meta = {
  title: 'Molecules/DateInput',
  component: DateInput,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: readme.replace(/^#[^\n]*\n+/, ''),
      },
    },
  },
  argTypes: {
    inputSize: { control: 'select', options: ['sm', 'md', 'lg'] },
    startView: { control: 'select', options: ['days', 'years'] },
    locale: { control: 'select', options: ['en', 'es', 'it'] },
    min: { control: 'text' },
    max: { control: 'text' },
    rounded: { control: 'boolean' },
    required: { control: 'boolean' },
    disabled: { control: 'boolean' },
  },
  args: { label: 'Date' },
} satisfies Meta<typeof DateInput>;

export default meta;
type Story = StoryObj<typeof meta>;

const DateInputDemo = ({ value: initialValue = '', ...args }: DateInputProps) => {
  const [value, setValue] = useState(initialValue);

  return (
    <div className="min-h-[48rem] max-w-[36rem]">
      <DateInput {...args} value={value} onChange={(event) => setValue(event.target.value)} />
    </div>
  );
};

export const Default: Story = {
  args: { value: '2026-12-22' },
  render: (args) => <DateInputDemo {...args} />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await userEvent.click(canvas.getByRole('button', { name: 'Open calendar: Date' }));
    await userEvent.click(canvas.getByRole('button', { name: 'Thursday, December 24, 2026' }));
    await expect(canvas.getByLabelText('Date')).toHaveValue('2026-12-24');
  },
};

export const Rounded: Story = {
  args: { value: '2026-12-22', rounded: true },
  render: (args) => <DateInputDemo {...args} />,
};

export const BirthDate: Story = {
  args: {
    label: 'Fecha de nacimiento',
    locale: 'es',
    startView: 'years',
    max: '2026-12-22',
    rounded: true,
    labels: {
      open: 'Abrir calendario',
      previousMonth: 'Mes anterior',
      nextMonth: 'Mes siguiente',
      previousYear: 'Año anterior',
      nextYear: 'Año siguiente',
      chooseYear: 'Elegí el año',
      today: 'Hoy',
      clear: 'Borrar',
    },
  },
  render: (args) => <DateInputDemo {...args} />,
};

export const WithLimits: Story = {
  args: { value: '2026-12-15', min: '2026-12-10', max: '2026-12-20', hint: 'Only ten days' },
  render: (args) => <DateInputDemo {...args} />,
};

export const WithError: Story = {
  args: { value: '2026-12-22', error: 'Choose a past date' },
  render: (args) => <DateInputDemo {...args} />,
};

export const Disabled: Story = {
  args: { value: '2026-12-22', disabled: true },
  render: (args) => <DateInputDemo {...args} />,
};
