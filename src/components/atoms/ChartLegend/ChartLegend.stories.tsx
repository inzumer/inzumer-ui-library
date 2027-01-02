import { sharedArgTypes } from '@/test/sharedArgTypes';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, within } from 'storybook/test';
import { ChartLegend } from './ChartLegend';
import readme from './README.md?raw';

const meta = {
  title: 'Atoms/ChartLegend',
  component: ChartLegend,
  tags: ['autodocs'],
  parameters: { docs: { description: { component: readme.replace(/^#[^\n]*\n+/, '') } } },
  argTypes: {
    ...sharedArgTypes('className'),
    items: { description: 'Name, color, shape and optional value of each series.' },
    heading: { description: 'Bold text before the items.', control: 'text' },
  },
} satisfies Meta<typeof ChartLegend>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    heading: '2025',
    items: [
      {
        id: 'in',
        label: 'Income',
        color: 'rgb(var(--color-success-600))',
        value: '2,360',
        shape: 'circle',
      },
      {
        id: 'out',
        label: 'Spending',
        color: 'rgb(var(--color-danger-700))',
        value: '2,310',
        shape: 'square',
      },
    ],
  },
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).getAllByRole('listitem')).toHaveLength(3);
  },
};

export const Shapes: Story = {
  args: {
    items: (['circle', 'square', 'diamond', 'ring', 'frame', 'line'] as const).map((shape) => ({
      id: shape,
      label: shape,
      color: 'var(--text-primary)',
      shape,
    })),
  },
};
