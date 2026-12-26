import { frameArgTypes, sharedArgTypes } from '@/test/sharedArgTypes';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Badge } from './Badge';
import readme from './README.md?raw';

const meta = {
  title: 'Atoms/Badge',
  component: Badge,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: readme.replace(/^#[^\n]*\n+/, ''),
      },
    },
  },
  argTypes: {
    ...frameArgTypes,
    ...sharedArgTypes('className', 'icon', 'tone', 'colors'),
    size: { description: 'Padding and text size.' },
    uppercase: { description: 'Shows the text in capital letters.' },
  },

  args: { children: 'New' },
} satisfies Meta<typeof Badge>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Uppercase: Story = { args: { children: 'Featured', uppercase: true } };

export const Tones: Story = {
  render: (args) => (
    <div style={{ display: 'flex', gap: 8 }}>
      {(['neutral', 'info', 'success', 'warning', 'error'] as const).map((tone) => (
        <Badge key={tone} {...args} tone={tone} uppercase>
          {tone}
        </Badge>
      ))}
    </div>
  ),
};

export const WithColorsAndRadius: Story = {
  args: {
    size: 'md',
    radius: 'md',
    children: 'Sweet',
    colors: { background: 'rgb(var(--color-primary-100))', text: 'rgb(var(--color-primary-900))' },
  },
};

export const Outlined: Story = {
  args: {
    border: 'strong',
    radius: 'control',
    colors: { background: 'transparent', text: 'var(--text-primary)' },
  },
};
