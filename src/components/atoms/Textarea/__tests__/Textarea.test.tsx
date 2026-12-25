import { Textarea } from '@components';
import { render, screen } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';

describe('Textarea', () => {
  it('associates the label and accepts multi-line text', async () => {
    const user = userEvent.setup();
    render(<Textarea label="Prices" />);
    const textarea = screen.getByRole('textbox', { name: 'Prices' });
    await user.type(textarea, '40{Enter}50');
    expect(textarea).toHaveValue('40\n50');
  });

  it('shows the error, sets aria-invalid and hides the hint', () => {
    render(<Textarea label="Prices" hint="One per line" error="Add two prices" />);
    const textarea = screen.getByRole('textbox', { name: 'Prices' });
    expect(textarea).toHaveAttribute('aria-invalid', 'true');
    expect(textarea).toHaveAccessibleDescription('Add two prices');
    expect(screen.queryByText('One per line')).not.toBeInTheDocument();
  });

  it('describes the textarea with the hint', () => {
    render(<Textarea label="Prices" hint="One per line" />);
    expect(screen.getByRole('textbox')).toHaveAccessibleDescription('One per line');
  });

  it('applies the resize variant and a custom className', () => {
    render(<Textarea resize="none" className="custom-class" />);
    expect(screen.getByRole('textbox')).toHaveClass('resize-none', 'custom-class');
  });

  it('aligns the label with rounded fields and never gets the pill radius', () => {
    render(<Textarea rounded label="Description" />);
    expect(screen.getByRole('textbox')).toHaveClass('rounded-control');
    expect(screen.getByRole('textbox')).not.toHaveClass('rounded-full');
    expect(screen.getByText('Description')).toHaveClass('px-3');
  });

  it('is two lines tall unless rows says otherwise', () => {
    const { rerender } = render(<Textarea />);
    expect(screen.getByRole('textbox')).toHaveAttribute('rows', '2');
    rerender(<Textarea rows={5} />);
    expect(screen.getByRole('textbox')).toHaveAttribute('rows', '5');
  });

  it('stops at maxLength and counts the characters as they are typed', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(<Textarea label="Note" defaultValue="ab" maxLength={5} onChange={onChange} />);
    expect(screen.getByText('2/5')).toBeInTheDocument();
    await user.type(screen.getByRole('textbox'), 'cdefg');
    expect(screen.getByRole('textbox')).toHaveValue('abcde');
    expect(screen.getByText('5/5')).toBeInTheDocument();
    expect(onChange).toHaveBeenCalledTimes(3);
  });

  it('counts a controlled value and announces it only near the limit', () => {
    const { rerender } = render(
      <Textarea hint="Optional" maxLength={100} value="abc" onChange={vi.fn()} />,
    );
    expect(screen.getByText('3/100')).toHaveAttribute('aria-live', 'off');
    expect(screen.getByRole('textbox')).toHaveAccessibleDescription('Optional 3/100');
    rerender(
      <Textarea hint="Optional" maxLength={100} value={'a'.repeat(80)} onChange={vi.fn()} />,
    );
    expect(screen.getByText('80/100')).toHaveAttribute('aria-live', 'polite');
  });

  it('has no counter without a limit or with showCount off', () => {
    const { rerender } = render(<Textarea id="note" />);
    expect(screen.getByRole('textbox')).not.toHaveAttribute('aria-describedby');
    rerender(<Textarea id="note" maxLength={5} showCount={false} />);
    expect(screen.getByRole('textbox')).toHaveAttribute('maxlength', '5');
    expect(screen.queryByText('0/5')).not.toBeInTheDocument();
  });
});
