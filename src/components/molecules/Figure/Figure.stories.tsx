import { sharedArgTypes, surfaceArgTypes } from '@/test/sharedArgTypes';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, userEvent, within } from 'storybook/test';
import { BarChart } from '@components/molecules/BarChart';
import { Figure } from './Figure';
import readme from './README.md?raw';

const meta = {
  title: 'Molecules/Figure',
  component: Figure,
  tags: ['autodocs'],
  parameters: { docs: { description: { component: readme.replace(/^#[^\n]*\n+/, '') } } },
  argTypes: {
    ...sharedArgTypes('className', 'children'),
    ...surfaceArgTypes,
    title: { description: 'What it shows, where and when. Names the figure.', control: 'text' },
    titleAs: {
      description: 'Heading level of the title.',
      control: 'select',
      options: ['h2', 'h3', 'h4', 'h5', 'h6'],
    },
    unit: { description: 'Unit of the numbers.', control: 'text' },
    summary: { description: 'What the chart says, in one sentence.', control: 'text' },
    notes: { description: 'Lines below the chart: notes and source.' },
    table: { description: 'The same data as a table, and the texts of its button.' },
    tableButtonId: { description: '`id` and `data-testid` of the table button.' },
    tableButtonTrack: { description: '`data-track` of the table button.' },
  },
} satisfies Meta<typeof Figure>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    title: 'Figure 1. Spending by area. Example province. 2025',
    titleAs: 'h3',
    unit: 'Millions of pesos',
    summary: 'Three of every 10 pesos go to education.',
    notes: [
      { label: 'Note:', content: 'Amounts in 2025 pesos.' },
      { label: 'Source:', content: 'Made up for this example.' },
    ],
    table: {
      columns: ['Area', 'Amount'],
      rows: [
        ['Education', '690'],
        ['Health', '330'],
      ],
      showLabel: 'See table',
      hideLabel: 'Hide table',
    },
    children: (
      <BarChart
        label="Spending by area"
        items={[
          { id: 'education', label: 'Education', value: 690 },
          { id: 'health', label: 'Health', value: 330 },
        ]}
      />
    ),
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.tab();
    await userEvent.keyboard('{Enter}');
    await expect(canvas.getByRole('table')).toBeVisible();
    await expect(canvas.getByRole('button', { name: 'Hide table' })).toHaveFocus();
  },
};
