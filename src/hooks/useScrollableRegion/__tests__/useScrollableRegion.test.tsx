import { useScrollableRegion } from '@hooks';
import { act, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';

const Region = () => <div {...useScrollableRegion()} data-testid="region" />;

const mockHeights = (scrollHeight: number, clientHeight: number) => {
  const resize = { run: () => {} };

  vi.stubGlobal(
    'ResizeObserver',
    class {
      constructor(callback: () => void) {
        resize.run = callback;
      }
      observe = vi.fn();
      disconnect = vi.fn();
    },
  );
  vi.spyOn(HTMLElement.prototype, 'scrollHeight', 'get').mockReturnValue(scrollHeight);
  vi.spyOn(HTMLElement.prototype, 'clientHeight', 'get').mockReturnValue(clientHeight);

  return resize;
};

afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe('useScrollableRegion', () => {
  it('should be reachable with Tab when the content does not fit', () => {
    const resize = mockHeights(500, 200);
    render(<Region />);
    act(() => resize.run());
    expect(screen.getByTestId('region')).toHaveAttribute('tabindex', '0');
  });

  it('should stay out of the Tab order when everything fits', () => {
    const resize = mockHeights(200, 200);
    render(<Region />);
    act(() => resize.run());
    expect(screen.getByTestId('region')).not.toHaveAttribute('tabindex');
  });

  it('should work without ResizeObserver', () => {
    render(<Region />);
    expect(screen.getByTestId('region')).not.toHaveAttribute('tabindex');
  });
});
