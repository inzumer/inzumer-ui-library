import { sharedArgTypes } from '@/test/sharedArgTypes';
import type { Meta, StoryObj } from '@storybook/react-vite';
import readme from './README.md?raw';
import { RichText } from './RichText';

const VARIANTS = [
  'h1',
  'h2',
  'h3',
  'h4',
  'h5',
  'h6',
  's1',
  's2',
  's3',
  's4',
  'p1',
  'p2',
  'p3',
  'p4',
] as const;

const meta = {
  title: 'Atoms/RichText',
  component: RichText,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: readme.replace(/^#[^\n]*\n+/, ''),
      },
    },
  },
  argTypes: {
    ...sharedArgTypes('className'),
    variant: {
      description: 'Text style. Also picks the HTML tag.',
      control: 'select',
      options: ['h1', 'h2', 'h3', 'h4', 'h5', 'h6', 's1', 's2', 's3', 's4', 'p1', 'p2', 'p3', 'p4'],
    },
    weight: {
      description: 'Font weight.',
      control: 'select',
      options: ['light', 'normal', 'bold'],
    },
    as: { description: 'HTML tag, when it differs from the variant.' },
    bold: { description: 'Shortcut for a bold weight.' },
  },
} satisfies Meta<typeof RichText>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    variant: 'p2',
    children: 'The quick brown fox jumps over the lazy dog.',
  },
};

export const Heading: Story = {
  args: {
    variant: 'h2',
    children: 'A section heading',
  },
};

export const AllVariants: Story = {
  args: { children: 'The quick brown fox' },
  render: ({ children, ...args }) => (
    <div className="flex flex-col gap-2">
      {VARIANTS.map((variant) => (
        <RichText {...args} key={variant} variant={variant}>
          {variant} — {children}
        </RichText>
      ))}
    </div>
  ),
};
