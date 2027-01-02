import { sharedArgTypes } from '@/test/sharedArgTypes';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, within } from 'storybook/test';
import { ColumnChart } from './ColumnChart';
import readme from './README.md?raw';

const meta = {
  title: 'Molecules/ColumnChart',
  component: ColumnChart,
  tags: ['autodocs'],
  parameters: { docs: { description: { component: readme.replace(/^#[^\n]*\n+/, '') } } },
  argTypes: {
    ...sharedArgTypes('className'),
    items: { description: 'Name and value of each column, oldest first.' },
    label: { description: 'Accessible name of the list.', control: 'text' },
    color: { description: 'Color of the columns. 3:1 over the background.', control: 'color' },
    negativeColor: { description: 'Color below zero.', control: 'color' },
    positiveLabel: {
      description: 'Name of the values over zero. Shows the legend.',
      control: 'text',
    },
    negativeLabel: {
      description: 'Name of the values below zero. Shows the legend.',
      control: 'text',
    },
    formatValue: { description: 'Writes each number, with its unit and language.', control: false },
    emptyLabel: { description: 'Shown when a value is `null`.', control: 'text' },
  },
} satisfies Meta<typeof ColumnChart>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    label: 'Result by year',
    color: 'rgb(var(--color-success-600))',
    negativeColor: 'rgb(var(--color-danger-700))',
    positiveLabel: 'Surplus',
    negativeLabel: 'Deficit',
    items: [-80, -130, 40, 20, -110, 60, null, 50].map((value, index) => ({
      id: String(2018 + index),
      label: 2018 + index,
      value,
    })),
  },
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).getByText('-130')).toBeVisible();
  },
};
