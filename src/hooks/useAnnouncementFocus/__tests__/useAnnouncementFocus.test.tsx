import { useAnnouncementFocus } from '@hooks';
import { render, screen } from '@testing-library/react';
import { useRef } from 'react';
import { describe, expect, it } from 'vitest';

const Harness = ({ active }: { active: boolean }) => {
  const ref = useRef<HTMLDivElement>(null);
  useAnnouncementFocus(active, ref);

  return (
    <>
      <button type="button">save</button>
      <button type="button">other</button>
      <input aria-label="name" />
      <div ref={ref} tabIndex={-1} data-testid="announcement">
        <button type="button">undo</button>
      </div>
    </>
  );
};

const openFrom = (element: () => HTMLElement) => {
  const { rerender } = render(<Harness active={false} />);
  element().focus();
  rerender(<Harness active />);

  return { close: () => rerender(<Harness active={false} />) };
};

const saveButton = () => screen.getByRole('button', { name: 'save' });

describe('useAnnouncementFocus', () => {
  it('should focus the announcement and give focus back when it closes', () => {
    const { close } = openFrom(saveButton);
    expect(screen.getByTestId('announcement')).toHaveFocus();

    close();
    expect(saveButton()).toHaveFocus();
  });

  it('should not interrupt someone who is typing', () => {
    openFrom(() => screen.getByRole('textbox', { name: 'name' }));
    expect(screen.getByRole('textbox', { name: 'name' })).toHaveFocus();
  });

  it('should keep focus that is already inside the announcement', () => {
    openFrom(() => screen.getByRole('button', { name: 'undo' }));
    expect(screen.getByRole('button', { name: 'undo' })).toHaveFocus();
  });

  it('should leave focus alone when the person already moved on', () => {
    const { close } = openFrom(saveButton);
    screen.getByRole('button', { name: 'other' }).focus();

    close();
    expect(screen.getByRole('button', { name: 'other' })).toHaveFocus();
  });
});
