import { sharedArgTypes } from '@/test/sharedArgTypes';
import type { Meta, StoryObj } from '@storybook/react-vite';
import type { SVGProps } from 'react';
import { Icon } from './Icon';
import readme from './README.md?raw';

const CheckIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} {...props}>
    <path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const meta = {
  title: 'Atoms/Icon',
  component: Icon,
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
    size: { description: 'Width and height.', control: 'select', options: ['sm', 'md', 'lg'] },
    label: { description: 'Accessible name. Without it the icon is decorative.' },
    name: {
      description:
        'Icon from the library. Loads the whole set: import the icon alone when you can.',
    },
    icon: { description: 'SVG component to render.' },
  },
} satisfies Meta<typeof Icon>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    icon: CheckIcon,
    label: 'Success',
  },
};

export const Sizes: Story = {
  args: {
    icon: CheckIcon,
  },
  render: (args) => (
    <div className="flex items-center gap-3 text-(--text-primary)">
      <Icon {...args} size="sm" />
      <Icon {...args} size="md" />
      <Icon {...args} size="lg" />
    </div>
  ),
};

export const Decorative: Story = {
  args: {
    icon: CheckIcon,
  },
};
