import { ChartLegend } from '@components';
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

describe('ChartLegend', () => {
  it('should list each series with its value and the heading', () => {
    render(
      <ChartLegend
        heading="2025"
        items={[
          { id: 'in', label: 'Income', color: 'green', value: '10' },
          { id: 'out', label: 'Spending', color: 'red', shape: 'ring' },
        ]}
      />,
    );

    expect(screen.getAllByRole('listitem').map((item) => item.textContent?.trim())).toEqual([
      '2025',
      'Income 10',
      'Spending',
    ]);
  });
});
