import { render, screen } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import { useRef } from 'react';
import { describe, expect, it } from 'vitest';
import { useFocusTrap } from '../useFocusTrap';

type TrapProps = { active: boolean; empty?: boolean; focusable?: boolean };

const Trap = ({ active, empty = false, focusable = true }: TrapProps) => {
  const ref = useRef<HTMLDivElement>(null);
  useFocusTrap(active, ref);

  return (
    <div ref={ref} {...(focusable && { tabIndex: -1 })} data-testid="trap">
      {!empty && (
        <>
          <button type="button">first</button>
          <button type="button">last</button>
        </>
      )}
    </div>
  );
};

const Harness = (props: TrapProps) => (
  <>
    <button type="button">outside</button>
    <Trap {...props} />
  </>
);

describe('useFocusTrap', () => {
  it('should move focus to the container itself when activated', () => {
    render(<Harness active />);
    expect(screen.getByTestId('trap')).toHaveFocus();
  });

  it('should focus the first focusable element when the container cannot take focus', () => {
    render(<Harness active focusable={false} />);
    expect(screen.getByRole('button', { name: 'first' })).toHaveFocus();
  });

  it('should keep the focus that is already inside the container', () => {
    const { rerender } = render(<Harness active={false} />);
    screen.getByRole('button', { name: 'last' }).focus();

    rerender(<Harness active />);
    expect(screen.getByRole('button', { name: 'last' })).toHaveFocus();
  });

  it('should go to the last element with Shift+Tab from the container', async () => {
    const user = userEvent.setup();
    render(<Harness active />);
    await user.tab({ shift: true });
    expect(screen.getByRole('button', { name: 'last' })).toHaveFocus();
  });

  it('should cycle Tab and Shift+Tab inside the container', async () => {
    const user = userEvent.setup();
    render(<Harness active />);

    await user.tab();
    expect(screen.getByRole('button', { name: 'first' })).toHaveFocus();
    await user.tab();
    expect(screen.getByRole('button', { name: 'last' })).toHaveFocus();
    await user.tab();
    expect(screen.getByRole('button', { name: 'first' })).toHaveFocus();
    await user.tab({ shift: true });
    expect(screen.getByRole('button', { name: 'last' })).toHaveFocus();
  });

  it('should ignore other keys', async () => {
    const user = userEvent.setup();
    render(<Harness active />);
    await user.keyboard('{ArrowDown}');
    expect(screen.getByTestId('trap')).toHaveFocus();
  });

  it('should focus the container and block Tab when nothing inside is focusable', async () => {
    const user = userEvent.setup();
    render(<Harness active empty />);
    expect(screen.getByTestId('trap')).toHaveFocus();
    await user.tab();
    expect(screen.getByTestId('trap')).toHaveFocus();
  });

  it('should restore focus to the previously focused element on deactivation', () => {
    const { rerender } = render(<Harness active={false} />);
    screen.getByRole('button', { name: 'outside' }).focus();

    rerender(<Harness active />);
    expect(screen.getByTestId('trap')).toHaveFocus();

    rerender(<Harness active={false} />);
    expect(screen.getByRole('button', { name: 'outside' })).toHaveFocus();
  });
});
