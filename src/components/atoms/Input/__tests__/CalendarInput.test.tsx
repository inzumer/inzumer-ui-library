import { BottomSheet, DateInput, Input, type CalendarInputProps } from '@components';
import { fireEvent, render, screen, within } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import { useState } from 'react';
import { afterEach, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest';

const Harness = ({ value: initial = '2026-12-22', ...props }: Omit<CalendarInputProps, 'type'>) => {
  const [value, setValue] = useState(initial);

  return (
    <Input
      type="calendar"
      id="visit"
      label="Date"
      {...props}
      value={value}
      onChange={(event) => setValue(event.target.value)}
    />
  );
};

const field = () => screen.getByLabelText('Date');
const trigger = () => screen.getByRole('button', { name: 'Open calendar: Date' });
const calendar = () => screen.queryByRole('dialog', { name: 'Open calendar' });
const button = (name: string | RegExp) =>
  within(calendar() as HTMLElement).getByRole('button', { name });

describe('Input type="calendar"', () => {
  beforeAll(async () => {
    const { unmount } = render(<Harness />);
    await vi.dynamicImportSettled();
    unmount();
  });

  beforeEach(() => {
    vi.useFakeTimers({ toFake: ['Date'], now: new Date(2026, 11, 22, 12) });
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.restoreAllMocks();
  });

  it('keeps a native date field that can be typed', () => {
    render(<Harness hint="When it was" />);
    expect(field()).toHaveAttribute('type', 'date');
    expect(field()).toHaveAccessibleDescription('When it was');
    fireEvent.change(field(), { target: { value: '2026-12-01' } });
    expect(field()).toHaveValue('2026-12-01');
    expect(calendar()).not.toBeInTheDocument();
  });

  it('opens on the selected day and picks another one', async () => {
    render(<Harness />);
    await userEvent.click(trigger());
    expect(trigger()).toHaveAttribute('aria-expanded', 'true');
    expect(button('Tuesday, December 22, 2026')).toHaveFocus();
    expect(button('Tuesday, December 22, 2026')).toHaveAttribute('aria-current', 'date');

    await userEvent.click(button('Thursday, December 24, 2026'));
    expect(field()).toHaveValue('2026-12-24');
    expect(calendar()).not.toBeInTheDocument();
    expect(trigger()).toHaveFocus();
  });

  it('works without a controlled value and gives the ref to the input', async () => {
    const ref = { current: null as HTMLInputElement | null };
    const onChange = vi.fn();
    render(
      <Input
        type="calendar"
        ref={ref}
        label="Date"
        defaultValue="2026-12-22"
        onChange={onChange}
      />,
    );
    await userEvent.click(trigger());
    await userEvent.click(button('Wednesday, December 23, 2026'));
    expect(ref.current).toHaveValue('2026-12-23');
    expect(onChange).toHaveBeenCalledOnce();
  });

  it('moves with the keyboard and picks with Enter', async () => {
    render(<Harness />);
    trigger().focus();
    await userEvent.keyboard('{Enter}{ArrowRight}{ArrowDown}{PageDown}');
    expect(button('Saturday, January 30, 2027')).toHaveFocus();
    await userEvent.keyboard('x{Enter}');
    expect(field()).toHaveValue('2027-01-30');
  });

  it('opens from the field with the keys of the native picker, never the native picker', () => {
    render(<Harness />);
    expect(fireEvent.click(field())).toBe(false);
    expect(fireEvent.keyDown(field(), { key: 'ArrowDown' })).toBe(true);
    expect(calendar()).not.toBeInTheDocument();
    expect(fireEvent.keyDown(field(), { key: 'ArrowDown', altKey: true })).toBe(false);
    expect(calendar()).toBeInTheDocument();
  });

  it('changes the month with the arrows without losing the focus of the button', async () => {
    render(<Harness />);
    await userEvent.click(trigger());
    await userEvent.click(button('Next month'));
    expect(screen.getByRole('grid', { name: 'January 2027' })).toBeInTheDocument();
    expect(button('Next month')).toHaveFocus();
    await userEvent.click(button('Previous month'));
    expect(screen.getByRole('grid', { name: 'December 2026' })).toBeInTheDocument();
  });

  it('goes through years and months to reach a distant date', async () => {
    render(<Harness value="" startView="years" max="2026-12-22" />);
    await userEvent.click(trigger());
    expect(button('2026')).toHaveFocus();
    expect(screen.queryByRole('button', { name: '2027' })).not.toBeInTheDocument();
    await userEvent.click(button('1990'));
    await userEvent.click(button('Next year'));
    await userEvent.click(button('Previous year'));
    await userEvent.click(button('May'));
    await userEvent.click(button('Thursday, May 17, 1990'));
    expect(field()).toHaveValue('1990-05-17');

    await userEvent.click(trigger());
    await userEvent.click(button('May 1990, Choose a year'));
    expect(button('1990')).toHaveAttribute('aria-pressed', 'true');
    await userEvent.click(button('Choose a year'));
    expect(screen.getByRole('grid', { name: 'May 1990' })).toBeInTheDocument();
  });

  it('does not pick or move outside the limits', async () => {
    render(<Harness value="2026-12-15" min="2026-12-10" max="2026-12-20" />);
    await userEvent.click(trigger());
    expect(button('Wednesday, December 9, 2026')).toBeDisabled();
    expect(button('Monday, December 21, 2026')).toBeDisabled();
    expect(button('Previous month')).toBeDisabled();
    expect(button('Next month')).toBeDisabled();
    expect(button('Today')).toBeDisabled();
    await userEvent.keyboard('{PageDown}');
    expect(button('Sunday, December 20, 2026')).toHaveFocus();
  });

  it('picks today and clears an optional date', async () => {
    render(<Harness value="2026-12-01" />);
    await userEvent.click(trigger());
    await userEvent.click(button('Today'));
    expect(field()).toHaveValue('2026-12-22');
    await userEvent.click(trigger());
    await userEvent.click(button('Clear'));
    expect(field()).toHaveValue('');
  });

  it('cannot clear a required date', async () => {
    render(<Harness required />);
    await userEvent.click(trigger());
    expect(screen.queryByRole('button', { name: 'Clear' })).not.toBeInTheDocument();
  });

  it('closes with Escape without closing the sheet around it', async () => {
    const onClose = vi.fn();
    render(
      <BottomSheet open onClose={onClose} title="New study">
        <Harness />
      </BottomSheet>,
    );
    await userEvent.click(trigger());
    await userEvent.keyboard('{Escape}');
    expect(calendar()).not.toBeInTheDocument();
    expect(trigger()).toHaveFocus();
    expect(onClose).not.toHaveBeenCalled();
    await userEvent.keyboard('{Escape}');
    expect(onClose).toHaveBeenCalledOnce();
  });

  it.each([
    ['the field', () => field()],
    ['the button', () => trigger()],
    ['an empty part of the calendar', () => screen.getByRole('group')],
  ])('closes only the calendar with Escape from %s', async (_, target) => {
    const onClose = vi.fn();
    render(
      <BottomSheet open onClose={onClose} title="New study">
        <Harness />
      </BottomSheet>,
    );
    await userEvent.click(trigger());
    fireEvent.keyDown(target(), { key: 'Escape' });
    expect(calendar()).not.toBeInTheDocument();
    expect(onClose).not.toHaveBeenCalled();
  });

  it('closes from the button, outside clicks and when the focus leaves', async () => {
    render(
      <>
        <Harness />
        <p>Outside</p>
        <button type="button">After</button>
      </>,
    );
    await userEvent.click(trigger());
    await userEvent.click(trigger());
    expect(calendar()).not.toBeInTheDocument();
    await userEvent.click(trigger());
    await userEvent.click(field());
    expect(calendar()).not.toBeInTheDocument();
    await userEvent.click(trigger());
    await userEvent.click(screen.getByText('Outside'));
    expect(calendar()).not.toBeInTheDocument();
    await userEvent.click(trigger());
    screen.getByRole('button', { name: 'After' }).focus();
    await vi.waitFor(() => expect(calendar()).not.toBeInTheDocument());
  });

  it('follows the language and the first day of the week', async () => {
    render(<Harness locale="es" weekStartsOn={0} labels={{ today: 'Hoy' }} rounded />);
    await userEvent.click(trigger());
    expect(screen.getByRole('grid', { name: 'diciembre de 2026' })).toBeInTheDocument();
    expect(screen.getAllByRole('columnheader')[0]).toHaveAttribute('abbr', 'domingo');
    expect(button('Hoy')).toBeInTheDocument();
  });

  it.each([
    ['centered when it fits', { left: 100, right: 420 }, '0px'],
    ['inside the left edge', { left: -60, right: 260 }, '76px'],
    ['inside the right edge', { left: 740, right: 1060 }, '-76px'],
  ])('opens %s', async (_, rect, marginLeft) => {
    vi.spyOn(document.documentElement, 'clientWidth', 'get').mockReturnValue(1000);
    vi.spyOn(HTMLElement.prototype, 'getBoundingClientRect').mockReturnValue(rect as DOMRect);
    render(<Harness />);
    await userEvent.click(trigger());
    expect(calendar()).toHaveClass('left-1/2', '-translate-x-1/2');
    expect((calendar() as HTMLElement).style.marginLeft).toBe(marginLeft);
  });

  it('gives ids and tracking names to its buttons, but never tracks a day', async () => {
    render(
      <Harness
        buttonIds={{ open: 'visit-button-open' }}
        buttonTracks={{ open: 'home.form.button.open', next: 'home.form.button.next' }}
      />,
    );
    expect(screen.getByTestId('visit-button-open')).toHaveAttribute(
      'data-track',
      'home.form.button.open',
    );
    await userEvent.click(trigger());
    expect(button('Next month')).toHaveAttribute('data-track', 'home.form.button.next');
    expect(screen.getByTestId('visit-day-2026-12-24')).not.toHaveAttribute('data-track');
  });

  it.each([{ disabled: true }, { readOnly: true }])('does not open when %o', (props) => {
    render(<Harness {...props} error="Wrong" />);
    expect(trigger()).toBeDisabled();
    expect(field()).toHaveAttribute('aria-invalid', 'true');
    fireEvent.keyDown(field(), { key: 'F4' });
    expect(calendar()).not.toBeInTheDocument();
  });

  it('is the same field as DateInput', async () => {
    const ref = { current: null as HTMLInputElement | null };
    render(<DateInput ref={ref} label="Date" />);
    expect(field()).toBe(ref.current);
    await userEvent.click(trigger());
    expect(calendar()).toBeInTheDocument();
  });

  it.each([
    ['smoothly', false, 'smooth'],
    ['at once with reduced motion', true, 'auto'],
  ])('comes into view %s', async (_, matches, behavior) => {
    const scrollIntoView = vi.fn();
    HTMLElement.prototype.scrollIntoView = scrollIntoView;
    vi.stubGlobal('matchMedia', () => ({ matches }));
    render(<Harness />);
    await userEvent.click(trigger());
    expect(scrollIntoView).toHaveBeenCalledExactlyOnceWith({ block: 'nearest', behavior });
    vi.unstubAllGlobals();
    Reflect.deleteProperty(HTMLElement.prototype, 'scrollIntoView');
  });

  it('keeps its space after closing, so the page does not jump back', async () => {
    const { container } = render(<Harness />);
    const reserved = () => container.querySelector('.invisible');
    expect(reserved()).not.toBeInTheDocument();
    await userEvent.click(trigger());
    await userEvent.keyboard('{Escape}');
    expect(calendar()).not.toBeInTheDocument();
    expect(reserved()).toHaveAttribute('aria-hidden', 'true');
  });
});
