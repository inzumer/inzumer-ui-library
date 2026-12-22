import type { Meta, StoryObj } from '@storybook/react';
import { expect, userEvent, within } from '@storybook/test';
import { useState } from 'react';
import type { CalendarInputProps } from './CalendarInput';
import { Input } from './Input';

const meta = {
  title: 'Atoms/Input/Calendar',
  component: Input,
  tags: ['autodocs'],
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
  args: { type: 'calendar', label: 'Date' },
} satisfies Meta<typeof Input>;

export default meta;
type Story = StoryObj<CalendarInputProps>;

const CalendarInputDemo = ({ value: initialValue = '', ...args }: CalendarInputProps) => {
  const [value, setValue] = useState(initialValue);

  return (
    <div className="min-h-[48rem] max-w-[36rem]">
      <Input {...args} value={value} onChange={(event) => setValue(event.target.value)} />
    </div>
  );
};

export const Default: Story = {
  args: { value: '2026-12-22' },
  render: (args) => <CalendarInputDemo {...args} />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await userEvent.click(canvas.getByRole('button', { name: 'Open calendar: Date' }));
    await userEvent.click(
      await canvas.findByRole('button', { name: 'Thursday, December 24, 2026' }),
    );
    await expect(canvas.getByLabelText('Date')).toHaveValue('2026-12-24');
  },
};

export const Rounded: Story = {
  args: { value: '2026-12-22', rounded: true },
  render: (args) => <CalendarInputDemo {...args} />,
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
  render: (args) => <CalendarInputDemo {...args} />,
};

export const Periods: Story = {
  args: {
    value: '2026-12-22',
    rounded: true,
    periods: [
      { from: '2026-12-03', to: '2026-12-07', label: 'Period', tone: 'error' },
      { from: '2026-12-14', to: '2026-12-19', label: 'Fertile days', tone: 'success' },
    ],
  },
  render: (args) => <CalendarInputDemo {...args} />,
};

export const WithLimits: Story = {
  args: { value: '2026-12-15', min: '2026-12-10', max: '2026-12-20', hint: 'Only ten days' },
  render: (args) => <CalendarInputDemo {...args} />,
};

export const WithError: Story = {
  args: { value: '2026-12-22', error: 'Choose a past date' },
  render: (args) => <CalendarInputDemo {...args} />,
};

export const Disabled: Story = {
  args: { value: '2026-12-22', disabled: true },
  render: (args) => <CalendarInputDemo {...args} />,
};
