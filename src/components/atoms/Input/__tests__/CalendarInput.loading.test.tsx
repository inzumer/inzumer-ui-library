import { Calendar, Input } from '@components';
import { act, fireEvent, render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { loadCalendar } from '../CalendarInput.loader';

vi.mock('../CalendarInput.loader', () => ({
  getLoadedCalendar: () => undefined,
  loadCalendar: vi.fn(),
}));

const showPicker = vi.fn<() => void>();

const open = () => fireEvent.click(screen.getByRole('button', { name: 'Open calendar: Date' }));

describe('Input calendar download', () => {
  beforeEach(() => {
    vi.mocked(loadCalendar).mockReset().mockResolvedValue(Calendar);
    showPicker.mockReset();
    HTMLInputElement.prototype.showPicker = showPicker;
  });

  it('downloads the calendar only for its type', async () => {
    const { rerender } = render(<Input type="date" label="Date" />);
    expect(loadCalendar).not.toHaveBeenCalled();
    await act(async () => rerender(<Input type="calendar" label="Date" />));
    expect(loadCalendar).toHaveBeenCalledOnce();
  });

  it('keeps the place of the calendar while it arrives', async () => {
    render(<Input type="calendar" label="Date" />);
    open();
    expect(screen.getByRole('dialog', { name: 'Open calendar' })).toHaveAttribute(
      'aria-busy',
      'true',
    );
    expect(screen.queryByRole('grid')).not.toBeInTheDocument();
    expect(await screen.findByRole('grid')).toBeInTheDocument();
    expect(screen.getByRole('dialog')).toHaveAttribute('aria-busy', 'false');
  });

  it.each([
    ['opens the picker of the browser', () => undefined, false],
    [
      'focuses the field when the browser has no picker',
      () => {
        throw new Error('Not allowed');
      },
      true,
    ],
  ])('%s if the calendar cannot be downloaded', async (_, picker, focused) => {
    showPicker.mockImplementation(picker);
    vi.mocked(loadCalendar).mockRejectedValue(new Error('Offline'));
    render(<Input type="calendar" label="Date" />);
    await act(async () => open());
    expect(showPicker).toHaveBeenCalledOnce();
    expect(screen.getByRole('button')).toHaveAttribute('aria-expanded', 'false');
    expect(screen.getByLabelText('Date') === document.activeElement).toBe(focused);
  });
});
