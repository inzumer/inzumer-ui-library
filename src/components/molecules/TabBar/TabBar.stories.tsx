import { sharedArgTypes } from '@/test/sharedArgTypes';
import type { Meta, StoryObj } from '@storybook/react-vite';
import readme from './README.md?raw';
import { TabBar } from './TabBar';

const meta = {
  title: 'Molecules/TabBar',
  component: TabBar,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component: readme.replace(/^#[^\n]*\n+/, ''),
      },
      story: { inline: false, height: '160px' },
    },
  },
  argTypes: {
    ...sharedArgTypes('label'),
    items: { description: 'Sections with their icon and link.' },
    action: { description: 'Round button beside the bar.' },
  },
} satisfies Meta<typeof TabBar>;

export default meta;
type Story = StoryObj<typeof meta>;

const items = [
  { href: '#home', label: 'Home', icon: 'home', currentIcon: 'home-filled' },
  { href: '#history', label: 'History', icon: 'history' },
  {
    href: '#notifications',
    label: 'Notifications',
    icon: 'notifications',
    currentIcon: 'notifications-filled',
  },
  { href: '#user', label: 'Account', icon: 'person', currentIcon: 'person-filled' },
] as const;

export const Default: Story = {
  args: {
    label: 'Main',
    items: items.map((item, index) => ({ ...item, current: index === 0 })),
    action: { label: 'Add a record', icon: 'add' },
  },
};

export const WithoutAction: Story = {
  args: {
    label: 'Main',
    items: items.map((item, index) => ({ ...item, current: index === 3 })),
  },
};
