import { Calendar, DateInput, type CalendarPeriod, type CalendarProps } from '@components';
import { render, screen, within } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import { useState } from 'react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

const PERIODS: CalendarPeriod[] = [
  { from: '2026-12-15', to: '2026-12-17', label: 'Trip', tone: 'success' },
  { from: '2026-12-17', to: '2026-12-18', label: 'Rest', color: 'teal' },
  { from: '2026-12-30', to: '2027-01-02', label: 'Holidays' },
  { from: '2026-12-09', to: '2026-12-01', label: 'Backwards' },
];

const Harness = ({ value: initial = '', onSelect, ...props }: Partial<CalendarProps>) => {
  const [value, setValue] = useState(initial);

  return (
    <Calendar
      id="cycle"
      aria-label="Cycle"
      {...props}
      value={value}
      onSelect={(date) => {
        setValue(date);
        onSelect?.(date);
      }}
    />
  );
};

const day = (date: string) => screen.getByTestId(`cycle-day-${date}`);
const strip = (date: string) =>
  day(date).parentElement?.querySelector<HTMLElement>('[data-calendar-period]');

describe('Calendar', () => {
  beforeEach(() => {
    vi.useFakeTimers({ toFake: ['Date'], now: new Date(2026, 11, 22, 12) });
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('shows the current month in the page without taking the focus', () => {
    const ref = { current: null as HTMLDivElement | null };
    render(<Calendar ref={ref} aria-label="Cycle" className="mt-4" onSelect={vi.fn()} />);
    expect(screen.getByRole('group', { name: 'Cycle' })).toBe(ref.current);
    expect(ref.current).toHaveClass('mt-4');
    expect(screen.getByRole('grid', { name: 'December 2026' })).toBeInTheDocument();
    expect(document.body).toHaveFocus();
  });

  it('picks a day of another month and follows it', async () => {
    const onSelect = vi.fn();
    render(<Harness onSelect={onSelect} />);
    await userEvent.click(day('2027-01-02'));
    expect(onSelect).toHaveBeenCalledWith('2027-01-02');
    expect(screen.getByRole('grid', { name: 'January 2027' })).toBeInTheDocument();
    expect(day('2027-01-02')).toHaveFocus();
  });

  it('follows a value that arrives later, and ignores an impossible one', () => {
    const { rerender } = render(<Calendar onSelect={vi.fn()} value="2026-02-31" />);
    expect(screen.getByRole('grid', { name: 'December 2026' })).toBeInTheDocument();
    rerender(<Calendar onSelect={vi.fn()} value="2025-03-04" />);
    expect(screen.getByRole('grid', { name: 'March 2025' })).toBeInTheDocument();
    rerender(<Calendar onSelect={vi.fn()} value="" />);
    expect(screen.getByRole('grid', { name: 'March 2025' })).toBeInTheDocument();
  });

  it('goes back to today from the years', async () => {
    render(<Harness startView="years" />);
    await userEvent.click(screen.getByRole('button', { name: 'Today' }));
    expect(screen.getByRole('grid', { name: 'December 2026' })).toBeInTheDocument();
  });

  it('only clears when it is allowed to', async () => {
    const onSelect = vi.fn();
    const { unmount } = render(<Harness value="2026-12-22" />);
    expect(screen.queryByRole('button', { name: 'Clear' })).not.toBeInTheDocument();
    unmount();
    render(<Harness value="2026-12-22" clearable onSelect={onSelect} />);
    await userEvent.click(screen.getByRole('button', { name: 'Clear' }));
    expect(onSelect).toHaveBeenCalledWith('');
  });

  it('paints each period from its first to its last day', () => {
    render(<Harness periods={PERIODS} rounded />);
    expect(strip('2026-12-14')).toBeNull();
    expect(strip('2026-12-15')).toHaveClass('rounded-l-full');
    expect(strip('2026-12-16')).not.toHaveClass('rounded-l-full', 'rounded-r-full');
    expect(strip('2026-12-18')).toHaveClass('rounded-r-full');
    expect(strip('2026-12-15')?.style.getPropertyValue('--calendar-period')).toContain('success');
    expect(strip('2026-12-30')?.style.getPropertyValue('--calendar-period')).toContain('info');
  });

  it('paints the last period of a shared day and names both', () => {
    render(<Harness periods={PERIODS} />);
    expect(strip('2026-12-17')?.style.getPropertyValue('--calendar-period')).toBe('teal');
    expect(day('2026-12-17')).toHaveAccessibleName('Thursday, December 17, 2026, Trip, Rest');
  });

  it('rounds a strip where a week or the month cuts it', () => {
    render(
      <Harness
        rounded
        periods={[
          { from: '2026-12-05', to: '2026-12-08', label: 'Trip' },
          { from: '2026-12-31', to: '2027-01-02', label: 'Holidays' },
        ]}
      />,
    );
    expect(strip('2026-12-05')).not.toHaveClass('rounded-r-full');
    expect(strip('2026-12-06')).toHaveClass('rounded-r-full');
    expect(strip('2026-12-07')).toHaveClass('rounded-l-full');
    expect(strip('2026-12-31')).toHaveClass('rounded-l-full', 'rounded-r-full');
  });

  it('marks a day over its strip, unless a later period covers it', () => {
    const fertile: CalendarPeriod = { from: '2026-12-15', to: '2026-12-18', label: 'Trip' };
    const mark: CalendarPeriod = {
      from: '2026-12-17',
      to: '2026-12-17',
      label: 'Show',
      color: 'navy',
      textColor: 'white',
      variant: 'dot',
    };
    const dot = () =>
      day('2026-12-17').parentElement?.querySelector<HTMLElement>('[data-calendar-dot]');
    const { rerender } = render(<Harness periods={[fertile, mark]} />);

    expect(dot()?.style.getPropertyValue('--calendar-period')).toBe('navy');
    expect(day('2026-12-17').style.getPropertyValue('--calendar-period-text')).toBe('white');
    expect(strip('2026-12-16')).not.toHaveClass('rounded-r-md');
    rerender(<Harness periods={[mark, fertile]} />);
    expect(dot()).toBeNull();
  });

  it('draws expected days with a dashed outline', () => {
    render(
      <Harness
        periods={[{ from: '2026-12-15', to: '2026-12-17', label: 'Trip', variant: 'dashed' }]}
      />,
    );
    expect(strip('2026-12-15')).toHaveClass('border-dashed', 'border-l');
    expect(strip('2026-12-16')).not.toHaveClass('border-l');
    expect(strip('2026-12-17')).toHaveClass('border-r');
  });

  it('keeps the color of the period on the picked day', () => {
    render(<Harness periods={PERIODS} value="2026-12-16" />);
    expect(strip('2026-12-16')).not.toBeNull();
    expect(day('2026-12-16')).toHaveClass('border-(--btn-primary-bg)');
    expect(day('2026-12-16')).not.toHaveClass('bg-(--btn-primary-bg)');
  });

  it('lists the periods of the month with their dates', async () => {
    render(<Harness periods={PERIODS} />);
    const items = () => within(screen.getByRole('list')).getAllByRole('listitem');
    expect(items()).toHaveLength(3);
    expect(items()[0]).toHaveTextContent(/^Trip.*15.*17/);
    expect(items()[2]).toHaveTextContent(/^Holidays.*30.*2$/);
    expect(strip('2027-01-02')).toBeNull();

    await userEvent.click(screen.getByRole('button', { name: 'Next month' }));
    expect(items()).toHaveLength(1);
    expect(strip('2027-01-01')).not.toBeNull();

    await userEvent.click(screen.getByRole('button', { name: 'Next month' }));
    expect(screen.queryByRole('list')).not.toBeInTheDocument();
  });

  it('shows the periods inside a date field', async () => {
    render(<DateInput id="cycle" label="Date" periods={PERIODS} />);
    await userEvent.click(screen.getByRole('button', { name: 'Open calendar: Date' }));
    expect(within(screen.getByRole('dialog')).getByText('Trip')).toBeInTheDocument();
  });
});
