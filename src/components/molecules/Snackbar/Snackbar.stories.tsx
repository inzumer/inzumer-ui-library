import { sharedArgTypes } from '@/test/sharedArgTypes';
import { useStoryState } from '@/test/useStoryState';
import { Button, Input } from '@components';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { expect, fn, userEvent, waitFor, within } from 'storybook/test';
import readme from './README.md?raw';
import { Snackbar } from './Snackbar';

const meta = {
  title: 'Molecules/Snackbar',
  component: Snackbar,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: readme.replace(/^#[^\n]*\n+/, ''),
      },
    },
  },
  argTypes: {
    ...sharedArgTypes('className', 'open', 'onClose'),
    message: { description: 'What happened, in one sentence.' },
    duration: {
      description:
        'Milliseconds before it closes. `0` keeps it open. It waits while the pointer or the focus is on it.',
    },
    status: {
      description: 'Meaning of the message, with its colors. `error` interrupts the screen reader.',
      control: 'select',
      options: ['info', 'success', 'error', 'warning'],
    },
    action: { description: 'Follow-up button, such as Undo.' },
    focusOnOpen: {
      description:
        'Moves the focus to the message, unless the person is typing. It goes back when it closes.',
    },
  },
} satisfies Meta<typeof Snackbar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    open: false,
    onClose: fn(),
    message: 'Your changes have been saved.',
    status: 'success',
  },
  render: function Render(args) {
    const [open, setOpen] = useStoryState(args.open);

    return (
      <>
        <Button onClick={() => setOpen(true)}>Show snackbar</Button>
        <Snackbar {...args} open={open} onClose={() => setOpen(false)} />
      </>
    );
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const opener = canvas.getByRole('button', { name: 'Show snackbar' });

    opener.focus();
    await userEvent.keyboard('{Enter}');
    await waitFor(() => expect(canvas.getByRole('status')).toHaveFocus());

    await userEvent.keyboard('{Escape}');
    await expect(opener).toHaveFocus();
    await waitFor(() => expect(canvas.queryByRole('status')).not.toBeInTheDocument());

    await userEvent.keyboard('{Enter}');
    await waitFor(() => expect(canvas.getByRole('status')).toHaveFocus());
  },
};

export const WhileTyping: Story = {
  args: { open: false, onClose: fn(), message: 'Draft saved.', status: 'info' },
  render: function Render(args) {
    const [open, setOpen] = useStoryState(args.open);

    return (
      <>
        <Input label="Note" onChange={() => setOpen(true)} />
        <Snackbar {...args} open={open} onClose={() => setOpen(false)} />
      </>
    );
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const field = canvas.getByRole('textbox', { name: 'Note' });

    await userEvent.type(field, 'Hello');
    await expect(await canvas.findByRole('status')).toHaveTextContent('Draft saved.');
    await expect(field).toHaveFocus();
  },
};

export const WithAction: Story = {
  args: {
    open: false,
    onClose: fn(),
    message: 'Study deleted.',
    status: 'info',
    duration: 6000,
    action: { id: 'snackbar-button-undo', label: 'Undo', onClick: fn() },
  },
  render: function Render(args) {
    const [open, setOpen] = useStoryState(args.open);
    const [restored, setRestored] = useState(false);

    return (
      <>
        <Button
          onClick={() => {
            setRestored(false);
            setOpen(true);
          }}
        >
          Delete study
        </Button>
        {restored && <p>Study restored.</p>}
        <Snackbar
          {...args}
          open={open}
          onClose={() => setOpen(false)}
          action={args.action && { ...args.action, onClick: () => setRestored(true) }}
        />
      </>
    );
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    canvas.getByRole('button', { name: 'Delete study' }).focus();
    await userEvent.keyboard('{Enter}');
    await waitFor(() => expect(canvas.getByRole('status')).toHaveFocus());
    await userEvent.tab();
    await expect(canvas.getByRole('button', { name: 'Undo' })).toHaveFocus();
    await userEvent.keyboard('{Enter}');
    await expect(await canvas.findByText('Study restored.')).toBeInTheDocument();
  },
};

const statuses = ['info', 'success', 'error', 'warning'] as const;

export const Statuses: Story = {
  args: { open: false, onClose: fn(), message: 'This is a message.', duration: 0 },
  render: function Render(args) {
    const [active, setActive] = useState<(typeof statuses)[number]>();

    return (
      <>
        <div className="flex gap-2">
          {statuses.map((status) => (
            <Button key={status} size="sm" onClick={() => setActive(status)}>
              {status}
            </Button>
          ))}
        </div>
        <Snackbar
          {...args}
          key={active}
          open={Boolean(active)}
          status={active}
          onClose={() => setActive(undefined)}
        />
      </>
    );
  },
};
