import { sharedArgTypes } from '@/test/sharedArgTypes';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, within } from 'storybook/test';
import { BarChart } from './BarChart';
import readme from './README.md?raw';

const meta = {
  title: 'Molecules/BarChart',
  component: BarChart,
  tags: ['autodocs'],
  parameters: { docs: { description: { component: readme.replace(/^#[^\n]*\n+/, '') } } },
  argTypes: {
    ...sharedArgTypes('className'),
    items: { description: 'Name and value of each bar, in the order to show them.' },
    label: { description: 'Accessible name of the list.', control: 'text' },
    color: { description: 'Color of the bars. 3:1 over the background.', control: 'color' },
    formatValue: { description: 'Writes each number, with its unit and language.', control: false },
    emptyLabel: { description: 'Shown when a value is `null`.', control: 'text' },
    reference: { description: 'A value to compare with, marked on every bar.' },
  },
} satisfies Meta<typeof BarChart>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    label: 'Jobs by industry',
    items: [
      { id: 'trade', label: 'Trade', value: 310 },
      { id: 'industry', label: 'Industry', value: 240 },
      { id: 'farming', label: 'Farming', value: 150 },
      { id: 'mining', label: 'Mining', value: null },
    ],
    emptyLabel: 'No data',
  },
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).getByText('No data')).toBeVisible();
  },
};

export const Comparison: Story = {
  args: {
    label: 'Spending per person',
    color: 'var(--input-border)',
    reference: { label: 'Whole country', value: 1640 },
    items: [
      { id: 'north', label: 'North', value: 2310 },
      { id: 'here', label: 'Here', value: 1848, highlighted: true, color: 'var(--btn-primary-bg)' },
      { id: 'south', label: 'South', value: 1520 },
    ],
  },
};
