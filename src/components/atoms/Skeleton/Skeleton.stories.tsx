import { sharedArgTypes } from '@/test/sharedArgTypes';
import type { Meta, StoryObj } from '@storybook/react-vite';
import readme from './README.md?raw';
import { Skeleton } from './Skeleton';

const meta = {
  title: 'Atoms/Skeleton',
  component: Skeleton,
  tags: ['autodocs'],
  parameters: { docs: { description: { component: readme.replace(/^#[^\n]*\n+/, '') } } },
  argTypes: {
    ...sharedArgTypes('className'),
    shape: {
      description: 'Shape of the placeholder.',
      control: 'select',
      options: ['rectangle', 'circle', 'text'],
    },
    animation: { description: 'Pulse or still.', control: 'select', options: ['pulse', 'none'] },
    width: { description: 'CSS width.' },
    height: { description: 'CSS height.' },
    label: { description: 'Text announced while loading.' },
  },
} satisfies Meta<typeof Skeleton>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { width: 280, height: 140, label: 'Loading card image' },
};

export const TextLines: Story = {
  render: (args) => (
    <div className="w-72 space-y-3">
      <Skeleton {...args} shape="text" width="90%" label="Loading title" />
      <Skeleton {...args} shape="text" width="70%" label="Loading first line" />
      <Skeleton {...args} shape="text" width="80%" label="Loading second line" />
    </div>
  ),
};

export const Card: Story = {
  render: (args) => (
    <article className="flex w-80 flex-col gap-4 rounded-xl border border-(--border-default) p-4">
      <Skeleton {...args} width="100%" height={144} label="Loading card image" />
      <Skeleton {...args} shape="text" width="65%" label="Loading card title" />
      <Skeleton {...args} shape="text" width="100%" label="Loading card description" />
      <Skeleton {...args} shape="text" width="80%" label="Loading card details" />
    </article>
  ),
};

export const Section: Story = {
  render: (args) => (
    <section className="w-full max-w-xl space-y-5 rounded-xl border border-(--border-default) p-5">
      <div className="flex items-center gap-3">
        <Skeleton {...args} shape="circle" width={48} height={48} label="Loading profile photo" />
        <div className="flex-1 space-y-2">
          <Skeleton {...args} shape="text" width="45%" label="Loading section title" />
          <Skeleton {...args} shape="text" width="30%" label="Loading subtitle" />
        </div>
      </div>
      <Skeleton {...args} width="100%" height={180} label="Loading section content" />
    </section>
  ),
};

export const Static: Story = {
  args: { width: 280, height: 140, animation: 'none', label: 'Static loading placeholder' },
};
