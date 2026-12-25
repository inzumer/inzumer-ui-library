import { Snackbar } from '@components';
import { act, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

beforeEach(() => {
  vi.useFakeTimers();
});

afterEach(() => {
  vi.useRealTimers();
});

describe('Snackbar', () => {
  it('renders nothing when closed', () => {
    render(<Snackbar open={false} onClose={vi.fn()} message="Saved!" />);
    expect(screen.queryByText('Saved!')).not.toBeInTheDocument();
  });

  it('renders its message when open', () => {
    render(<Snackbar open onClose={vi.fn()} message="Saved!" duration={0} />);
    expect(screen.getByText('Saved!')).toBeInTheDocument();
  });

  it('uses role="alert" for error status', () => {
    render(<Snackbar open onClose={vi.fn()} message="Failed" status="error" duration={0} />);
    expect(screen.getByRole('alert')).toHaveTextContent('Failed');
  });

  it('uses role="status" for non-error statuses', () => {
    render(<Snackbar open onClose={vi.fn()} message="Saved!" status="success" duration={0} />);
    expect(screen.getByRole('status')).toHaveTextContent('Saved!');
  });

  it('auto-dismisses after the given duration', () => {
    const onClose = vi.fn();
    render(<Snackbar open onClose={onClose} message="Saved!" duration={3000} />);

    vi.advanceTimersByTime(2999);
    expect(onClose).not.toHaveBeenCalled();

    vi.advanceTimersByTime(1);
    expect(onClose).toHaveBeenCalledOnce();
  });

  it('does not auto-dismiss when duration is 0', () => {
    const onClose = vi.fn();
    render(<Snackbar open onClose={onClose} message="Saved!" duration={0} />);

    vi.advanceTimersByTime(10_000);
    expect(onClose).not.toHaveBeenCalled();
  });

  it('applies a custom className alongside its own classes', () => {
    render(
      <Snackbar open onClose={vi.fn()} message="Saved!" duration={0} className="custom-class" />,
    );
    expect(screen.getByText('Saved!')).toHaveClass('custom-class', 'rounded-control');
  });

  it('renders no action button without an action', () => {
    render(<Snackbar open onClose={vi.fn()} message="Saved!" duration={0} />);
    expect(screen.queryByRole('button')).not.toBeInTheDocument();
  });

  it('runs the action and closes when the action is pressed', () => {
    const onClose = vi.fn();
    const onClick = vi.fn();
    render(
      <Snackbar
        open
        onClose={onClose}
        message="Study deleted"
        duration={0}
        action={{ label: 'Undo', onClick }}
      />,
    );

    fireEvent.click(screen.getByRole('button', { name: 'Undo' }));
    expect(onClick).toHaveBeenCalledOnce();
    expect(onClose).toHaveBeenCalledOnce();
  });

  it('should take focus when it opens and give it back when it closes', () => {
    const snackbar = (open: boolean) => (
      <>
        <button type="button">Save</button>
        <Snackbar open={open} onClose={vi.fn()} message="Saved!" duration={0} />
      </>
    );
    const { rerender } = render(snackbar(false));
    screen.getByRole('button', { name: 'Save' }).focus();

    rerender(snackbar(true));
    expect(screen.getByRole('status')).toHaveFocus();

    rerender(snackbar(false));
    expect(screen.getByRole('button', { name: 'Save' })).toHaveFocus();
  });

  it('should attach its ref only once while it is open', () => {
    const ref = vi.fn();
    const { rerender } = render(
      <Snackbar ref={ref} open onClose={vi.fn()} message="Saving" duration={0} />,
    );

    rerender(<Snackbar ref={ref} open onClose={vi.fn()} message="Saved!" duration={0} />);
    expect(ref).toHaveBeenCalledOnce();
  });

  it('should leave focus where it was with focusOnOpen={false}', () => {
    render(<Snackbar open onClose={vi.fn()} message="Saved!" duration={0} focusOnOpen={false} />);
    expect(screen.getByRole('status')).not.toHaveFocus();
  });

  it('should close with Escape and ignore other keys', () => {
    const onClose = vi.fn();
    render(<Snackbar open onClose={onClose} message="Saved!" duration={0} />);

    fireEvent.keyDown(screen.getByRole('status'), { key: 'a' });
    expect(onClose).not.toHaveBeenCalled();

    fireEvent.keyDown(screen.getByRole('status'), { key: 'Escape' });
    expect(onClose).toHaveBeenCalledOnce();
  });

  it('should wait while the pointer is over it', () => {
    const onClose = vi.fn();
    render(<Snackbar open onClose={onClose} message="Saved!" duration={3000} />);

    fireEvent.pointerEnter(screen.getByRole('status'));
    vi.advanceTimersByTime(10_000);
    expect(onClose).not.toHaveBeenCalled();

    fireEvent.pointerLeave(screen.getByRole('status'));
    vi.advanceTimersByTime(3000);
    expect(onClose).toHaveBeenCalledOnce();
  });

  it('should wait while its action has focus', () => {
    const onClose = vi.fn();
    const action = { label: 'Undo', onClick: vi.fn() };
    render(<Snackbar open onClose={onClose} message="Deleted" duration={3000} action={action} />);
    const undo = screen.getByRole('button', { name: 'Undo' });

    fireEvent.focus(undo);
    vi.advanceTimersByTime(10_000);
    expect(onClose).not.toHaveBeenCalled();

    fireEvent.blur(undo);
    vi.advanceTimersByTime(3000);
    expect(onClose).toHaveBeenCalledOnce();
  });

  it('should count down again after reopening, even if it closed under the pointer', () => {
    const onClose = vi.fn();
    const snackbar = (open: boolean) => (
      <Snackbar open={open} onClose={onClose} message="Saved!" duration={3000} />
    );
    const { rerender } = render(snackbar(true));
    fireEvent.pointerEnter(screen.getByRole('status'));

    rerender(snackbar(false));
    rerender(snackbar(true));
    act(() => vi.advanceTimersByTime(3000));
    expect(onClose).toHaveBeenCalledOnce();
  });
});
