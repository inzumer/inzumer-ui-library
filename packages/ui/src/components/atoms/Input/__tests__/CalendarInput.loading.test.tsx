import { Input } from '@components';
import { act, fireEvent, render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { CalendarPanel } from '@components/molecules/Calendar/CalendarPanel';
import { loadPanel } from '../CalendarInput.panel';

vi.mock('../CalendarInput.panel', () => ({ getLoadedPanel: () => undefined, loadPanel: vi.fn() }));

const showPicker = vi.fn<() => void>();

const open = () => fireEvent.click(screen.getByRole('button', { name: 'Open calendar: Date' }));

describe('Input calendar download', () => {
  beforeEach(() => {
    vi.mocked(loadPanel).mockReset().mockResolvedValue(CalendarPanel);
    showPicker.mockReset();
    HTMLInputElement.prototype.showPicker = showPicker;
  });

  it('downloads the calendar only for its type', async () => {
    const { rerender } = render(<Input type="date" label="Date" />);
    expect(loadPanel).not.toHaveBeenCalled();
    await act(async () => rerender(<Input type="calendar" label="Date" />));
    expect(loadPanel).toHaveBeenCalledOnce();
  });

  it('shows the calendar as soon as it arrives', async () => {
    render(<Input type="calendar" label="Date" />);
    open();
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    expect(await screen.findByRole('dialog', { name: 'Open calendar' })).toBeInTheDocument();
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
    vi.mocked(loadPanel).mockRejectedValue(new Error('Offline'));
    render(<Input type="calendar" label="Date" />);
    await act(async () => open());
    expect(showPicker).toHaveBeenCalledOnce();
    expect(screen.getByRole('button')).toHaveAttribute('aria-expanded', 'false');
    expect(screen.getByLabelText('Date') === document.activeElement).toBe(focused);
  });
});
