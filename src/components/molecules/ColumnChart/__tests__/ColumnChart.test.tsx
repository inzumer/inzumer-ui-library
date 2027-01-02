import { ColumnChart } from '@components';
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

describe('ColumnChart', () => {
  it('should draw the columns over and below zero', () => {
    const { container } = render(
      <ColumnChart
        label="Result"
        color="green"
        negativeColor="red"
        positiveLabel="Surplus"
        negativeLabel="Deficit"
        emptyLabel="No data"
        items={[
          { id: '1', label: '2023', value: 30 },
          { id: '2', label: '2024', value: -10 },
          { id: '3', label: '2025', value: null },
        ]}
      />,
    );
    const bars = [...container.querySelectorAll<HTMLElement>('[style*="height"]')];

    expect(screen.getByText('Surplus')).toBeInTheDocument();
    expect(screen.getByRole('list', { name: 'Result' })).toHaveTextContent(
      '2023302024-102025No data',
    );
    expect(bars.map(({ style }) => [style.top, style.height, style.backgroundColor])).toEqual([
      ['0%', '75%', 'green'],
      ['75%', '25%', 'red'],
      ['75%', '0%', 'green'],
    ]);
  });

  it('should have no legend without names and work with only zeros', () => {
    render(<ColumnChart label="Result" items={[{ id: '1', label: '2023', value: 0 }]} />);

    expect(screen.getAllByRole('list')).toHaveLength(1);
  });
});
