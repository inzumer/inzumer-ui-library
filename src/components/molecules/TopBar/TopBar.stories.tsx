import { sharedArgTypes } from '@/test/sharedArgTypes';
import type { Meta, StoryObj } from '@storybook/react-vite';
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
  argTypes: {
    ...sharedArgTypes('title'),
    titleAs: { description: 'HTML tag of the title.' },
    back: { description: 'Link or button to go back.' },
    action: { description: 'Icon button at the end.' },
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
