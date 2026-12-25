import { sharedArgTypes } from '@/test/sharedArgTypes';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { InstagramIcon } from '@components/atoms/Icons';
import { IconLink } from './IconLink';
import readme from './README.md?raw';

const meta = {
  title: 'Atoms/IconLink',
  component: IconLink,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: readme.replace(/^#[^\n]*\n+/, ''),
      },
    },
  },
  argTypes: {
    ...sharedArgTypes('className', 'href', 'label'),
    size: { description: 'Width and height.' },
    variant: { description: 'Background and border.' },
    icon: { description: 'Icon of the link.' },
    external: { description: 'Opens in a new tab.' },
  },

  args: {
    href: 'https://www.instagram.com',
    label: 'Instagram',
    icon: <InstagramIcon />,
    external: true,
  },
} satisfies Meta<typeof IconLink>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Ghost: Story = {};

export const Outline: Story = { args: { variant: 'outline' } };

export const Solid: Story = { args: { variant: 'solid' } };

export const Sizes: Story = {
  render: (args) => (
    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
      {(['md', 'lg'] as const).map((size) => (
        <IconLink key={size} {...args} size={size} variant="outline" />
      ))}
    </div>
  ),
};
