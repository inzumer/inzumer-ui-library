import { sharedArgTypes } from '@/test/sharedArgTypes';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Image } from './Image';
import readme from './README.md?raw';

const meta = {
  title: 'Atoms/Image',
  component: Image,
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
    fit: {
      description: 'How the photo fills its box.',
      control: 'select',
      options: ['cover', 'contain', 'fill'],
    },
    rounded: { description: 'Corner radius.', control: 'select', options: ['none', 'md', 'full'] },
    alt: { description: 'Text for people who cannot see the photo. Empty when decorative.' },
    lazy: { description: 'Loads the photo when it is near the screen.' },
  },
} satisfies Meta<typeof Image>;

export default meta;
type Story = StoryObj<typeof meta>;

const src = 'https://placehold.co/320x200';

export const Default: Story = {
  args: {
    src,
    alt: 'Placeholder image',
    width: 320,
    height: 200,
  },
};

export const Rounded: Story = {
  args: {
    src: 'https://placehold.co/160x160',
    alt: 'Rounded placeholder image',
    width: 160,
    height: 160,
    rounded: 'full',
  },
};
