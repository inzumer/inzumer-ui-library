import { surfaceArgTypes } from '@/test/sharedArgTypes';
import { Button, ListItem } from '@components';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from './Card';
import readme from './README.md?raw';

const meta = {
  title: 'Molecules/Card',
  component: Card,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: readme.replace(/^#[^\n]*\n+/, ''),
      },
    },
  },
  argTypes: {
    ...surfaceArgTypes,
    noPadding: { description: 'Removes the inner space.' },
  },
} satisfies Meta<typeof Card>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    noPadding: false,
  },
  render: (args) => (
    <Card {...args} className="w-80">
      <CardHeader>
        <CardTitle>Card title</CardTitle>
        <CardDescription>A short description of the card content.</CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-(--text-secondary)">
          This is the main content area of the card.
        </p>
      </CardContent>
      <CardFooter>
        <Button size="sm">Action</Button>
      </CardFooter>
    </Card>
  ),
};

export const NoPadding: Story = {
  args: { noPadding: true },
  render: (args) => (
    <Card {...args} className="w-80">
      <CardHeader>
        <CardTitle>Custom layout</CardTitle>
        <CardDescription>Compose sections manually without default padding.</CardDescription>
      </CardHeader>
    </Card>
  ),
};

export const WithList: Story = {
  args: { noPadding: true, border: 'strong', elevation: 'none' },
  render: (args) => (
    <Card {...args} className="w-80 overflow-hidden">
      <ul className="divide-y divide-(--border-default)">
        <li>
          <ListItem title="Personal data" icon="person" href="#personal" radius="none" />
        </li>
        <li>
          <ListItem title="Health data" icon="medication" href="#health" radius="none" />
        </li>
        <li>
          <ListItem title="Security" icon="lock" href="#security" radius="none" />
        </li>
      </ul>
    </Card>
  ),
};

export const Flat: Story = {
  args: {
    border: 'none',
    elevation: 'none',
    background: 'tertiary',
    radius: 'media',
    children: 'Without border or shadow',
  },
};
