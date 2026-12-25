import { checkDialogKeyboard } from '@/test/checkDialogKeyboard';
import { sharedArgTypes } from '@/test/sharedArgTypes';
import { useStoryState } from '@/test/useStoryState';
import { Button } from '@components';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import { Drawer } from './Drawer';
import readme from './README.md?raw';

const meta = {
  title: 'Molecules/Drawer',
  component: Drawer,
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
      'title',
      'closeLabel',
      'closeId',
      'closeTrack',
      'footer',
      'closeOnBackdropClick',
    ),
    side: { description: 'Side it slides from.' },
    size: { description: 'Side panel or full screen.' },
    titleClassName: { description: 'Classes for the title.' },
  },
} satisfies Meta<typeof Drawer>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    open: false,
    onClose: fn(),
    title: 'Menu',
    closeLabel: 'Close menu',
    side: 'right',
  },
  render: function Render(args) {
    const [open, setOpen] = useStoryState(args.open);

    return (
      <>
        <Button onClick={() => setOpen(true)}>Open drawer</Button>
        <Drawer {...args} open={open} onClose={() => setOpen(false)} footer={<p>Preferences</p>}>
          <nav aria-label="Main">
            <ul className="flex flex-col gap-2">
              <li>
                <a href="#home">Home</a>
              </li>
              <li>
                <a href="#calculator">Calculator</a>
              </li>
            </ul>
          </nav>
        </Drawer>
      </>
    );
  },
  play: ({ canvasElement }) => checkDialogKeyboard(canvasElement, 'Open drawer'),
};

export const FullScreen: Story = {
  ...Default,
  args: { ...Default.args, size: 'full' },
};

export const FromTheLeft: Story = {
  ...(Default.render ? { render: Default.render } : {}),
  args: { ...Default.args, side: 'left', title: 'Filters', closeLabel: 'Close filters' },
  play: ({ canvasElement }) => checkDialogKeyboard(canvasElement, 'Open drawer'),
};
