import type { Meta, StoryObj } from '@storybook/react';
import readme from './README.md?raw';
import { TopBar } from './TopBar';

const meta = {
  title: 'Molecules/TopBar',
  component: TopBar,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
    docs: { description: { component: readme.replace(/^#[^\n]*\n+/, '') } },
  },
} satisfies Meta<typeof TopBar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    title: 'Security',
    back: { label: 'Back', href: '#user' },
  },
};

export const WithAction: Story = {
  args: {
    title: 'Medication',
    back: { label: 'Back', href: '#home' },
    action: { label: 'Notifications', icon: 'notifications', href: '#notifications' },
  },
};

export const TitleOnly: Story = {
  args: { title: 'Account' },
};
