import { sharedArgTypes, surfaceArgTypes } from '@/test/sharedArgTypes';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import { Badge } from '@components/atoms/Badge';
import { ListItem } from './ListItem';
import readme from './README.md?raw';

const meta = {
  title: 'Molecules/ListItem',
  component: ListItem,
  tags: ['autodocs'],
  parameters: {
    docs: { description: { component: readme.replace(/^#[^\n]*\n+/, '') } },
  },
  argTypes: {
    ...surfaceArgTypes,
    ...sharedArgTypes('id', 'title', 'icon', 'href', 'className'),
    track: { description: '`data-track` of the row.' },
    subtitle: { description: 'Secondary text.' },
    leading: { description: 'Element before the text, instead of the icon.' },
    trailing: { description: 'Element at the end of the row.' },
    trailingAlign: {
      description:
        'Where `trailing` sits: on the first line of the title, or centered in the row, for a radio.',
      control: 'inline-radio',
      options: ['title', 'center'],
    },
    onClick: { description: 'Runs when pressed. Renders a button.' },
  },
} satisfies Meta<typeof ListItem>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Link: Story = {
  args: {
    title: 'Security',
    subtitle: 'Password, passkeys and two-step verification',
    icon: 'lock',
    href: '#security',
  },
};

export const LongText: Story = {
  args: {
    title: 'Lock screen widget with the data an emergency team needs',
    subtitle: 'Blood type, allergies, current medication, conditions and emergency contacts',
    icon: 'scan-qr',
    href: '#lock-screen',
  },
};

export const Button: Story = {
  args: { title: 'Change profile', icon: 'family', onClick: fn() },
};

export const Static: Story = {
  args: { title: 'Blood type', subtitle: '0+' },
};

export const Menu: Story = {
  args: { title: 'Personal data' },
  render: (args) => (
    <ul className="flex flex-col gap-2">
      <li>
        <ListItem {...args} title="Personal data" icon="person" href="#personal" />
      </li>
      <li>
        <ListItem {...args} title="Health data" icon="medication" href="#health" />
      </li>
      <li>
        <ListItem {...args} title="Family" icon="family" href="#family" />
      </li>
      <li>
        <ListItem {...args} title="Security" icon="lock" href="#security" />
      </li>
    </ul>
  ),
};

export const Outlined: Story = {
  args: { ...Link.args, border: 'default', background: 'none' },
};

export const Raised: Story = {
  args: { ...Link.args, elevation: 'floating', radius: 'card' },
};

export const CenteredTrailing: Story = {
  args: {
    title: 'Seven days',
    subtitle: 'For a treatment or a second visit with the same professional',
    icon: 'calendar',
    trailing: <Badge>Chosen</Badge>,
    trailingAlign: 'center',
  },
};
