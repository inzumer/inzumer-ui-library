import type { Meta, StoryObj } from '@storybook/react';
import { ListItem } from './ListItem';
import readme from './README.md?raw';

const meta = {
  title: 'Molecules/ListItem',
  component: ListItem,
  tags: ['autodocs'],
  parameters: {
    docs: { description: { component: readme.replace(/^#[^\n]*\n+/, '') } },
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
  args: { title: 'Change profile', icon: 'family', onClick: () => undefined },
};

export const Static: Story = {
  args: { title: 'Blood type', subtitle: '0+' },
};

export const Menu: Story = {
  args: { title: 'Personal data' },
  render: () => (
    <ul className="flex flex-col gap-2">
      <li>
        <ListItem title="Personal data" icon="person" href="#personal" />
      </li>
      <li>
        <ListItem title="Health data" icon="medication" href="#health" />
      </li>
      <li>
        <ListItem title="Family" icon="family" href="#family" />
      </li>
      <li>
        <ListItem title="Security" icon="lock" href="#security" />
      </li>
    </ul>
  ),
};
