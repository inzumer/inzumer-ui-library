import { Button } from '@components';
import type { Meta, StoryObj } from '@storybook/react';
import { expect, userEvent, waitForElementToBeRemoved, within } from '@storybook/test';
import { useState } from 'react';
import { Modal } from './Modal';
import readme from './README.md?raw';

const meta = {
  title: 'Molecules/Modal',
  component: Modal,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: readme.replace(/^#[^\n]*\n+/, ''),
      },
    },
  },
  argTypes: {
    title: { control: 'text' },
    maxHeight: { control: 'inline-radio', options: ['default', 'tall'] },
    mobileVariant: { control: 'inline-radio', options: ['modal', 'sheet'] },
  },
} satisfies Meta<typeof Modal>;

export default meta;
type Story = StoryObj<typeof meta>;

const renderWithFooter: Story['render'] = function Render(args) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button onClick={() => setOpen(true)}>Open modal</Button>
      <Modal
        {...args}
        open={open}
        onClose={() => setOpen(false)}
        footer={
          <>
            <Button variant="ghost" size="sm" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button size="sm" onClick={() => setOpen(false)}>
              Confirm
            </Button>
          </>
        }
      >
        <p className="text-sm text-(--text-secondary)">
          Are you sure you want to continue? This action cannot be undone.
        </p>
      </Modal>
    </>
  );
};

export const Default: Story = {
  args: {
    open: false,
    onClose: () => {},
    title: 'Confirm action',
    closeOnBackdropClick: true,
  },
  render: renderWithFooter,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await userEvent.click(canvas.getByRole('button', { name: 'Open modal' }));
    await expect(await canvas.findByRole('dialog')).toBeInTheDocument();

    await userEvent.keyboard('{Escape}');
    await waitForElementToBeRemoved(() => canvas.queryByRole('dialog'));
  },
};

export const LongWithClose: Story = {
  args: { ...Default.args, title: 'Project details', closeLabel: 'Close' },
  render: function Render(args) {
    const [open, setOpen] = useState(false);

    return (
      <>
        <Button onClick={() => setOpen(true)}>Open long modal</Button>
        <Modal {...args} open={open} onClose={() => setOpen(false)}>
          <div className="flex flex-col gap-4">
            {Array.from({ length: 12 }, (_, index) => (
              <p key={index} className="text-sm text-(--text-secondary)">
                Paragraph {index + 1}: enough text to make the body taller than the panel, so it
                scrolls while the title and the close button stay in place.
              </p>
            ))}
          </div>
        </Modal>
      </>
    );
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await userEvent.click(canvas.getByRole('button', { name: 'Open long modal' }));
    await expect(await canvas.findByRole('dialog')).toBeInTheDocument();

    await userEvent.click(canvas.getByRole('button', { name: 'Close' }));
    await waitForElementToBeRemoved(() => canvas.queryByRole('dialog'));
  },
};

export const SheetOnMobile: Story = {
  args: { ...Default.args, title: 'Delete this record?', mobileVariant: 'sheet' },
  parameters: { viewport: { defaultViewport: 'mobile1' } },
  render: renderWithFooter,
};
