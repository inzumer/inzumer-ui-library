import { sharedArgTypes, surfaceArgTypes } from '@/test/sharedArgTypes';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, within } from 'storybook/test';
import readme from './README.md?raw';
import { Stat } from './Stat';

const meta = {
  title: 'Atoms/Stat',
  component: Stat,
  tags: ['autodocs'],
  parameters: { docs: { description: { component: readme.replace(/^#[^\n]*\n+/, '') } } },
  argTypes: {
    ...sharedArgTypes('className'),
    ...surfaceArgTypes,
    label: { description: 'What the number is.', control: 'text' },
    value: { description: 'The number, already formatted.', control: 'text' },
    unit: { description: 'Unit of the number.', control: 'text' },
    detail: { description: 'Change or comparison, in words.', control: 'text' },
  },
} satisfies Meta<typeof Stat>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    label: 'Income in 2025',
    value: '$2,360',
    unit: 'millions',
    detail: '+8.3% from 2024',
  },
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).getByText('$2,360')).toBeVisible();
  },
};

export const OnlyValue: Story = { args: { label: 'Towns', value: '48' } };
