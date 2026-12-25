import { checkDialogKeyboard } from '@/test/checkDialogKeyboard';
import { sharedArgTypes } from '@/test/sharedArgTypes';
import { useStoryState } from '@/test/useStoryState';
import { Button } from '@components';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import { BottomSheet } from './BottomSheet';
import readme from './README.md?raw';

const meta = {
  title: 'Molecules/BottomSheet',
  component: BottomSheet,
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
  },
} satisfies Meta<typeof BottomSheet>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    open: false,
    onClose: fn(),
    title: 'Filter results',
    closeOnBackdropClick: true,
  },
  render: function Render(args) {
    const [open, setOpen] = useStoryState(args.open);

    return (
      <>
        <Button onClick={() => setOpen(true)}>Open bottom sheet</Button>
        <BottomSheet
          {...args}
          open={open}
          onClose={() => setOpen(false)}
          footer={
            <>
              <Button variant="ghost" size="sm" onClick={() => setOpen(false)}>
                Cancel
              </Button>
              <Button size="sm" onClick={() => setOpen(false)}>
                Apply
              </Button>
            </>
          }
        >
          <p className="text-sm text-(--text-secondary)">
            Pick the options that match what you are looking for.
          </p>
        </BottomSheet>
      </>
    );
  },
  play: ({ canvasElement }) => checkDialogKeyboard(canvasElement, 'Open bottom sheet'),
};

export const LongWithClose: Story = {
  args: { ...Default.args, title: 'Project details', closeLabel: 'Close' },
  render: function Render(args) {
    const [open, setOpen] = useStoryState(args.open);

    return (
      <>
        <Button onClick={() => setOpen(true)}>Open long bottom sheet</Button>
        <BottomSheet {...args} open={open} onClose={() => setOpen(false)}>
          <div className="flex flex-col gap-4">
            {Array.from({ length: 12 }, (_, index) => (
              <p key={index} className="text-sm text-(--text-secondary)">
                Paragraph {index + 1}: enough text to make the body taller than the panel, so it
                scrolls while the title and the close button stay in place.
              </p>
            ))}
          </div>
        </BottomSheet>
      </>
    );
  },
  play: ({ canvasElement }) => checkDialogKeyboard(canvasElement, 'Open long bottom sheet'),
};
