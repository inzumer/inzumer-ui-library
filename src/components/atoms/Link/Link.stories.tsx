import { sharedArgTypes } from '@/test/sharedArgTypes';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Link } from './Link';
import readme from './README.md?raw';

const meta = {
  title: 'Atoms/Link',
  component: Link,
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
    underline: {
      description: 'When the underline shows.',
      control: 'select',
      options: ['always', 'hover', 'none'],
    },
    as: { description: 'Component of your router.' },
    external: { description: 'Opens in a new tab.' },
  },
} satisfies Meta<typeof Link>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    href: '#',
    children: 'Visit the docs',
  },
};

export const AlwaysUnderlined: Story = {
  args: {
    href: '#',
    underline: 'always',
    children: 'Always underlined',
  },
};

export const External: Story = {
  args: {
    href: 'https://example.com',
    external: true,
    children: 'Opens in a new tab',
  },
};
