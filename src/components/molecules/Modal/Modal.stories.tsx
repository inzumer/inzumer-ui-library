import { checkDialogKeyboard } from '@/test/checkDialogKeyboard';
import { sharedArgTypes } from '@/test/sharedArgTypes';
import { useStoryState } from '@/test/useStoryState';
import { Button } from '@components';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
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
    ...sharedArgTypes(
      'open',
      'onClose',
      'footer',
      'closeLabel',
      'closeId',
      'closeTrack',
      'closeOnBackdropClick',
    ),
    title: { description: 'Main text. Also the accessible name when it has one.', control: 'text' },
    maxHeight: {
      description: 'Height limit for long content.',
      control: 'inline-radio',
      options: ['default', 'tall'],
    },
    mobileVariant: {
      description: '`sheet` turns it into a bottom sheet below 768 px.',
      control: 'inline-radio',
      options: ['modal', 'sheet'],
    },
  },
} satisfies Meta<typeof Modal>;

export default meta;
type Story = StoryObj<typeof meta>;

const renderWithFooter: Story['render'] = function Render(args) {
  const [open, setOpen] = useStoryState(args.open);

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
    onClose: fn(),
    title: 'Confirm action',
    closeOnBackdropClick: true,
  },
  render: renderWithFooter,
  play: ({ canvasElement }) => checkDialogKeyboard(canvasElement, 'Open modal'),
};

export const LongWithClose: Story = {
  args: { ...Default.args, title: 'Project details', closeLabel: 'Close' },
  render: function Render(args) {
    const [open, setOpen] = useStoryState(args.open);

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
  play: ({ canvasElement }) => checkDialogKeyboard(canvasElement, 'Open long modal'),
};

export const SheetOnMobile: Story = {
  args: { ...Default.args, title: 'Delete this record?', mobileVariant: 'sheet' },
  globals: { viewport: { value: 'mobile' } },
  render: renderWithFooter,
  play: ({ canvasElement }) => checkDialogKeyboard(canvasElement, 'Open modal'),
};
