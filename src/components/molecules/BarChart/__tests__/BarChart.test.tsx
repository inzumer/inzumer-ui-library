import { BarChart } from '@components';
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

const widths = (container: HTMLElement) =>
  [...container.querySelectorAll<HTMLElement>('[style*="width"]')].map(({ style }) => style.width);

describe('BarChart', () => {
  it('should draw each bar from zero and write its value', () => {
    const { container } = render(
      <BarChart
        label="Jobs"
        items={[
          { id: 'trade', label: 'Trade', value: 200 },
          { id: 'mining', label: 'Mining', value: 50 },
          { id: 'fishing', label: 'Fishing', value: null },
        ]}
        formatValue={(value) => `${value} jobs`}
        emptyLabel="No data"
      />,
    );

    expect(screen.getByRole('list', { name: 'Jobs' })).toHaveTextContent(
      'Trade200 jobsMining50 jobsFishingNo data',
    );
    expect(widths(container)).toEqual(['100%', '25%', '0%']);
  });

  it('should mark the reference, also when it is the largest', () => {
    const { container } = render(
      <BarChart
        label="Jobs"
        reference={{ label: 'Country', value: 400 }}
        items={[{ id: 'here', label: 'Here', value: 100, highlighted: true }]}
      />,
    );

    expect(screen.getByText('400')).toBeInTheDocument();
    expect(widths(container)).toEqual(['25%']);
    expect(container.querySelector('[style*="left: 100%"]')).toBeInTheDocument();
  });

  it('should work with no items or only zeros', () => {
    const { container, rerender } = render(<BarChart label="Jobs" items={[]} />);

    expect(screen.queryByRole('listitem')).not.toBeInTheDocument();

    rerender(<BarChart label="Jobs" items={[{ id: 'a', label: 'A', value: 0 }]} />);

    expect(widths(container)).toEqual(['0%']);
  });
});
