import { sharedArgTypes } from '@/test/sharedArgTypes';
import { useStoryState } from '@/test/useStoryState';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fireEvent, fn, userEvent, waitFor, within } from 'storybook/test';
import readme from './README.md?raw';
import { SignatureInput } from './SignatureInput';

const LABELS = {
  empty: 'Sign here',
  signed: 'signature loaded',
  upload: 'Upload a photo',
  clear: 'Clear',
  unreadable: 'We could not find a signature in that image.',
};

const meta = {
  title: 'Molecules/SignatureInput',
  component: SignatureInput,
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
      'label',
      'hint',
      'error',
      'rounded',
      'id',
      'data-track',
      'buttonIds',
      'buttonTracks',
      'className',
    ),
    labels: { description: 'Texts of the pad, its buttons and the error of a photo without ink.' },
    value: { description: 'PNG data URL of the signature, or `null`. The parent owns it.' },
    onChange: { description: 'Runs with the new signature after each stroke, photo or clear.' },
    disabled: { description: 'Blocks the pad and its buttons.', control: 'boolean' },
  },
  args: {
    label: 'Your signature',
    hint: 'Sign inside the box or upload a photo of your signature on white paper.',
    labels: LABELS,
    value: null,
    onChange: fn(),
    disabled: false,
    rounded: false,
  },
  render: function Render(args) {
    const [value, setValue] = useStoryState(args.value);

    return (
      <div className="max-w-md">
        <SignatureInput
          {...args}
          value={value}
          onChange={(next) => {
            setValue(next);
            args.onChange(next);
          }}
        />
      </div>
    );
  },
} satisfies Meta<typeof SignatureInput>;

export default meta;
type Story = StoryObj<typeof meta>;

const signOn = async (pad: HTMLElement) => {
  const { left, top, width, height } = pad.getBoundingClientRect();
  const at = (x: number, y: number) => ({
    pointerId: 1,
    clientX: left + width * x,
    clientY: top + height * y,
  });

  await fireEvent.pointerDown(pad, at(0.2, 0.6));

  for (let step = 1; step <= 40; step += 1) {
    const x = 0.2 + step * 0.015;
    await fireEvent.pointerMove(pad, at(x, 0.55 + Math.sin(step / 2) * 0.2));
  }

  await fireEvent.pointerUp(pad, at(0.8, 0.55));
};

const photoOf = async (draw: (context: CanvasRenderingContext2D) => void) => {
  const canvas = Object.assign(document.createElement('canvas'), { width: 600, height: 400 });
  const context = canvas.getContext('2d');

  if (context) {
    context.fillStyle = 'rgb(214 210 200)';
    context.fillRect(0, 0, 600, 400);
    draw(context);
  }

  const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, 'image/jpeg'));

  return new File(blob ? [blob] : [], 'signature.jpg', { type: 'image/jpeg' });
};

export const Default: Story = {};

export const Drawn: Story = {
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    await signOn(canvas.getByRole('img', { name: 'Your signature: Sign here' }));
    await expect(args.onChange).toHaveBeenLastCalledWith(
      expect.stringMatching(/^data:image\/png;base64,/),
    );
    await expect(
      canvas.getByRole('img', { name: 'Your signature: signature loaded' }),
    ).toBeVisible();
    await expect(canvas.getByRole('button', { name: 'Clear' })).toBeEnabled();
  },
};

export const FromAPhoto: Story = {
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    const photo = await photoOf((context) => {
      context.strokeStyle = 'rgb(30 40 120)';
      context.lineWidth = 8;
      context.beginPath();
      context.moveTo(150, 250);
      context.bezierCurveTo(220, 80, 280, 380, 450, 160);
      context.stroke();
    });
    await userEvent.upload(canvas.getByLabelText('Upload a photo', { selector: 'input' }), photo);
    await waitFor(() =>
      expect(args.onChange).toHaveBeenLastCalledWith(
        expect.stringMatching(/^data:image\/png;base64,/),
      ),
    );
    await expect(
      canvas.getByRole('img', { name: 'Your signature: signature loaded' }),
    ).toBeVisible();
  },
};

export const PhotoWithoutInk: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const photo = await photoOf(() => undefined);
    await userEvent.upload(canvas.getByLabelText('Upload a photo', { selector: 'input' }), photo);
    await expect(await canvas.findByRole('alert')).toHaveTextContent(LABELS.unreadable);
  },
};

export const ClearedWithTheKeyboard: Story = {
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    await signOn(canvas.getByRole('img', { name: /Your signature/ }));
    canvas.getByRole('button', { name: 'Clear' }).focus();
    await userEvent.keyboard('{Enter}');
    await expect(args.onChange).toHaveBeenLastCalledWith(null);
    await expect(canvas.getByRole('button', { name: 'Upload a photo' })).toHaveFocus();
  },
};

export const WithError: Story = {
  args: { error: 'Add your signature to continue.' },
};

export const Disabled: Story = {
  args: { disabled: true },
};
