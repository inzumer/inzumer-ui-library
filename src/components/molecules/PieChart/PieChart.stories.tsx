import { sharedArgTypes } from '@/test/sharedArgTypes';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn, userEvent, waitFor, within } from 'storybook/test';
import { PieChart } from './PieChart';
import readme from './README.md?raw';

const meta = {
  title: 'Molecules/PieChart',
  component: PieChart,
  tags: ['autodocs'],
  parameters: { docs: { description: { component: readme.replace(/^#[^\n]*\n+/, '') } } },
  argTypes: {
    ...sharedArgTypes('className'),
    items: { description: 'Parts of the whole. Those with `parts` can be opened.' },
    label: { description: 'Name of the whole, shown with its total.', control: 'text' },
    colors: { description: 'Colors of the first and the last slice. The ones between are mixed.' },
    backLabel: { description: 'Text of the button that goes back.', control: 'text' },
    formatValue: { description: 'Writes each number, with its unit and language.', control: false },
    formatShare: { description: 'Writes each share, from 0 to 1.', control: false },
    path: { description: 'Ids of the open parts, when the parent owns them, such as in the URL.' },
    onPathChange: { description: 'Runs with the ids of the open parts.' },
    backId: { description: '`id` and `data-testid` of the back button.' },
    backTrack: { description: '`data-track` of the back button.' },
  },
} satisfies Meta<typeof PieChart>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    label: 'Total spending',
    backLabel: 'Back',
    colors: ['rgb(var(--color-danger-900))', 'rgb(var(--color-danger-300))'],
    onPathChange: fn(),
    items: [
      {
        id: 'education',
        label: 'Education',
        value: 690,
        parts: [
          { id: 'primary', label: 'Primary', value: 400 },
          { id: 'secondary', label: 'Secondary', value: 290 },
        ],
      },
      { id: 'health', label: 'Health', value: 330 },
      { id: 'safety', label: 'Safety', value: 215 },
      { id: 'other', label: 'Other', value: 125 },
    ],
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.tab();
    await userEvent.keyboard('{Enter}');
    await expect(canvas.getByRole('button', { name: 'Back' })).toHaveFocus();
    await expect(canvas.getByText('Primary')).toBeInTheDocument();
    await userEvent.keyboard('{Enter}');
    await waitFor(() => expect(canvas.getByText('Health')).toBeVisible());
    await expect(canvas.getByRole('button', { name: /Education/ })).toHaveFocus();
  },
};
