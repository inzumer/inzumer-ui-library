import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createRef, useState } from 'react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { SignatureInput, type SignatureInputProps } from '../SignatureInput';
import { clearPad, readPad, showOnPad, signatureFromFile } from '../SignatureInput.canvas';

vi.mock('../SignatureInput.canvas', () => ({
  PAD: { width: 800, height: 320 },
  clearPad: vi.fn(),
  drawStroke: vi.fn(),
  pointOnPad: vi.fn(() => ({ x: 1, y: 1 })),
  readPad: vi.fn(() => 'data:image/png;base64,drawn'),
  showOnPad: vi.fn(async () => undefined),
  signatureFromFile: vi.fn(async () => 'data:image/png;base64,photo'),
}));

const LABELS = {
  empty: 'Sign here',
  signed: 'signature loaded',
  upload: 'Upload a photo',
  clear: 'Clear',
  unreadable: 'No signature found',
};

const SAVED = 'data:image/png;base64,saved';
const FILE = new File(['x'], 'signature.png', { type: 'image/png' });

const onChange = vi.fn();

const Controlled = ({ value: initial = null, ...props }: Partial<SignatureInputProps>) => {
  const [value, setValue] = useState(initial);

  return (
    <SignatureInput
      label="Signature"
      labels={LABELS}
      {...props}
      value={value}
      onChange={(next) => {
        onChange(next);
        setValue(next);
      }}
    />
  );
};

const pad = () => screen.getByRole('img');
const upload = () =>
  userEvent.upload(screen.getByLabelText('Upload a photo', { selector: 'input' }), FILE);

const sign = () => {
  fireEvent.pointerDown(pad());
  fireEvent.pointerMove(pad());
  fireEvent.pointerUp(pad());
};

describe('SignatureInput', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    HTMLElement.prototype.setPointerCapture = vi.fn();
  });

  it('should give the signature at the end of a stroke without drawing it again', () => {
    render(<Controlled />);
    expect(pad()).toHaveAccessibleName('Signature: Sign here');

    sign();

    expect(onChange).toHaveBeenCalledExactlyOnceWith('data:image/png;base64,drawn');
    expect(pad()).toHaveAccessibleName('Signature: signature loaded');
    expect(showOnPad).not.toHaveBeenCalled();
  });

  it('should ignore the pointer when nothing is being drawn', () => {
    render(<Controlled />);
    fireEvent.pointerMove(pad());
    fireEvent.pointerUp(pad());

    expect(readPad).not.toHaveBeenCalled();
    expect(onChange).not.toHaveBeenCalled();
  });

  it('should show a saved signature', () => {
    render(<Controlled value={SAVED} />);

    expect(showOnPad).toHaveBeenCalledExactlyOnceWith(pad(), SAVED, expect.any(Function));
    expect(screen.queryByText('Sign here')).toBeNull();
  });

  it('should say when a saved signature cannot be shown', async () => {
    vi.mocked(showOnPad).mockRejectedValueOnce(new Error('broken'));
    render(<Controlled value={SAVED} />);

    expect(await screen.findByRole('alert')).toHaveTextContent('No signature found');
  });

  it('should take the signature from a photo', async () => {
    render(<Controlled />);
    await upload();

    await waitFor(() => expect(onChange).toHaveBeenCalledWith('data:image/png;base64,photo'));
    expect(showOnPad).toHaveBeenCalled();
  });

  it('should open the files from the upload button', async () => {
    render(<Controlled />);
    const open = vi.spyOn(HTMLInputElement.prototype, 'click');
    await userEvent.click(screen.getByRole('button', { name: 'Upload a photo' }));

    expect(open).toHaveBeenCalledOnce();
    open.mockRestore();
  });

  it.each([
    ['has no ink', () => Promise.resolve(null)],
    ['cannot be read', () => Promise.reject(new Error('broken'))],
  ])('should keep the signature and say it when the photo %s', async (_, answer) => {
    vi.mocked(signatureFromFile).mockImplementationOnce(answer);
    render(<Controlled value={SAVED} hint="On white paper" />);
    await upload();

    expect(await screen.findByRole('alert')).toHaveTextContent('No signature found');
    expect(pad()).toHaveAccessibleDescription('No signature found');
    expect(onChange).not.toHaveBeenCalled();

    sign();
    expect(screen.queryByRole('alert')).toBeNull();
  });

  it('should clear it and move the focus to the upload button', async () => {
    render(<Controlled value={SAVED} />);
    await userEvent.click(screen.getByRole('button', { name: 'Clear' }));

    expect(onChange).toHaveBeenCalledExactlyOnceWith(null);
    expect(clearPad).toHaveBeenCalled();
    expect(screen.getByRole('button', { name: 'Upload a photo' })).toHaveFocus();
    expect(screen.getByRole('button', { name: 'Clear' })).toBeDisabled();
  });

  it('should forward the ref, ids and tracking names', () => {
    const ref = createRef<HTMLCanvasElement>();
    render(
      <SignatureInput
        ref={ref}
        id="signature"
        data-track="profile.signature.input.draw"
        label="Signature"
        labels={LABELS}
        value={null}
        onChange={onChange}
        buttonIds={{ upload: 'signature-upload' }}
        buttonTracks={{ upload: 'profile.signature.button.upload' }}
      />,
    );

    expect(ref.current).toBe(screen.getByTestId('signature'));
    expect(ref.current).toHaveAttribute('data-track', 'profile.signature.input.draw');
    expect(screen.getByTestId('signature-upload')).toHaveAttribute(
      'data-track',
      'profile.signature.button.upload',
    );
  });

  it('should block everything when disabled', () => {
    render(<Controlled value={SAVED} disabled />);

    expect(screen.getByRole('button', { name: 'Upload a photo' })).toBeDisabled();
    expect(screen.getByRole('button', { name: 'Clear' })).toBeDisabled();
  });
});
