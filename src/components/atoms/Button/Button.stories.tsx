import { sharedArgTypes } from '@/test/sharedArgTypes';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn, userEvent, within } from 'storybook/test';
import { Button } from './Button';
import readme from './README.md?raw';

const meta: Meta<typeof Button> = {
  title: 'Atoms/Button',
  component: Button,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: readme.replace(/^#[^\n]*\n+/, ''),
      },
    },
  },
  args: {
    onClick: fn(),
  },
  argTypes: {
    ...sharedArgTypes('className'),
    disabled: {
      description: 'Blocks every interaction and dims the component.',
      control: 'boolean',
    },
    variant: {
      description: 'Importance of the action.',
      control: 'select',
      options: ['primary', 'secondary', 'ghost', 'destructive'],
    },
    size: {
      description: 'Height, padding and text size.',
      control: 'select',
      options: ['sm', 'md', 'lg', 'icon'],
    },
    edge: {
      description: 'Aligns the text of a `ghost` button with the content at its side.',
      control: 'select',
      options: [undefined, 'start', 'end'],
    },
    fullWidth: { description: 'Takes the width of its container.', control: 'boolean' },
    rounded: { description: 'Fully rounded corners.', control: 'boolean' },
    loading: { description: 'Disabled and `aria-busy`, with the same text.', control: 'boolean' },
    onClick: { description: 'Runs when pressed.', action: 'clicked' },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
  args: {
    variant: 'primary',
    children: 'Button',
  },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    const button = canvas.getByRole('button', { name: 'Button' });

    await userEvent.click(button);
    await expect(args.onClick).toHaveBeenCalledOnce();
  },
};

export const Secondary: Story = {
  args: {
    variant: 'secondary',
    children: 'Button',
  },
};

export const Ghost: Story = {
  args: {
    variant: 'ghost',
    children: 'Button',
  },
};

export const GhostAtTheEdge: Story = {
  args: { variant: 'ghost', size: 'lg', rounded: true },
  render: (args) => (
    <div className="flex w-80 flex-col items-start gap-2 rounded-lg border border-(--border-default) p-4">
      <Button {...args} edge="start">
        Back
      </Button>
      <div className="flex w-full items-center justify-between">
        <span>Passkey</span>
        <Button {...args} edge="end">
          Remove
        </Button>
      </div>
      <Button rounded fullWidth size="lg">
        Save
      </Button>
    </div>
  ),
};

export const Destructive: Story = {
  args: {
    variant: 'destructive',
    children: 'Button',
  },
};

export const Sizes: Story = {
  args: {
    children: 'Button',
  },
  render: (args) => (
    <div className="flex items-center gap-3">
      <Button {...args} size="sm">
        Small
      </Button>
      <Button {...args} size="md">
        Medium
      </Button>
      <Button {...args} size="lg">
        Large
      </Button>
    </div>
  ),
};

export const Rounded: Story = {
  args: {
    children: 'Rounded button',
    rounded: true,
  },
};

export const Disabled: Story = {
  args: {
    children: 'Button',
    disabled: true,
  },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    const button = canvas.getByRole('button', { name: 'Button' });

    await expect(button).toBeDisabled();
    await userEvent.click(button, { pointerEventsCheck: 0 });
    await expect(args.onClick).not.toHaveBeenCalled();
  },
};

export const FullWidth: Story = {
  args: {
    children: 'Button',
    fullWidth: true,
  },
  parameters: {
    layout: 'padded',
  },
};

export const Loading: Story = {
  args: { children: 'Saving…', loading: true, rounded: true },
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).getByRole('button')).toHaveAttribute('aria-busy', 'true');
  },
};
