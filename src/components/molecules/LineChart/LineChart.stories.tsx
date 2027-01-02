import { sharedArgTypes } from '@/test/sharedArgTypes';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fireEvent, userEvent, within } from 'storybook/test';
import { LineChart } from './LineChart';
import readme from './README.md?raw';

const meta = {
  title: 'Molecules/LineChart',
  component: LineChart,
  tags: ['autodocs'],
  parameters: { docs: { description: { component: readme.replace(/^#[^\n]*\n+/, '') } } },
  argTypes: {
    ...sharedArgTypes('className'),
    categories: { description: 'Names of the horizontal axis, oldest first.' },
    series: { description: 'Name, color and one value per category. `null` leaves a gap.' },
    label: {
      description: 'Accessible name of the control that picks a category.',
      control: 'text',
    },
    formatValue: { description: 'Writes each number, with its unit and language.', control: false },
    emptyLabel: { description: 'Shown when a value is `null`.', control: 'text' },
    startAtZero: { description: 'Starts the vertical axis at zero.', control: 'boolean' },
    inputId: { description: '`id` and `data-testid` of the control.' },
    inputTrack: { description: '`data-track` of the control.' },
  },
} satisfies Meta<typeof LineChart>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    label: 'Year',
    categories: ['2018', '2019', '2020', '2021', '2022', '2023', '2024', '2025'],
    series: [
      {
        id: 'in',
        label: 'Income',
        color: 'rgb(var(--color-success-600))',
        values: [2480, 2390, 2210, 2420, 2510, 2540, 2180, 2360],
      },
      {
        id: 'out',
        label: 'Spending',
        color: 'rgb(var(--color-danger-700))',
        values: [2560, 2470, 2340, 2380, 2490, 2650, 2120, 2310],
      },
    ],
    startAtZero: false,
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.tab();
    await expect(canvas.getByRole('slider', { name: 'Year' })).toHaveFocus();
    await fireEvent.input(canvas.getByRole('slider', { name: 'Year' }), { target: { value: '6' } });
    await expect(canvas.getByRole('slider', { name: 'Year' })).toHaveAttribute(
      'aria-valuetext',
      '2024, Income 2180, Spending 2120',
    );
  },
};

export const ManyCategories: Story = {
  args: {
    label: 'Month',
    categories: Array.from(
      { length: 36 },
      (_, index) => `${(index % 12) + 1}/${24 + Math.floor(index / 12)}`,
    ),
    series: [
      {
        id: 'visits',
        label: 'Visits',
        color: 'var(--btn-primary-bg)',
        values: Array.from({ length: 36 }, (_, index) =>
          index === 10 ? null : 100 + index * 3 + (index % 5) * 8,
        ),
      },
    ],
    startAtZero: true,
  },
};
