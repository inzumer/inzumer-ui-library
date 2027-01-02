import { LineChart } from '@components';
import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

const categories = ['2023', '2024', '2025'];
const series = [
  { id: 'in', label: 'Income', color: 'green', values: [10, null, 30] },
  { id: 'out', label: 'Spending', color: 'red', values: [20, 25, 28] },
];

const plotOf = (slider: HTMLElement) => {
  const plot = slider.parentElement as HTMLElement;
  plot.getBoundingClientRect = () => new DOMRect(0, 0, 300, 100);

  return plot;
};

describe('LineChart', () => {
  it('should start in the last category and change with the control', () => {
    render(
      <LineChart
        label="Year"
        categories={categories}
        series={series}
        emptyLabel="No data"
        inputId="year"
        inputTrack="place.money.input.year"
      />,
    );
    const slider = screen.getByRole('slider', { name: 'Year' });

    expect(slider).toHaveAttribute('aria-valuetext', '2025, Income 30, Spending 28');
    expect(slider).toHaveAttribute('data-testid', 'year');
    expect(slider).toHaveAttribute('data-track', 'place.money.input.year');

    fireEvent.change(slider, { target: { value: '1' } });

    expect(slider).toHaveAttribute('aria-valuetext', '2024, Income No data, Spending 25');
    expect(screen.getByText('No data')).toBeInTheDocument();
  });

  it('should leave a gap where a value is missing', () => {
    const { container } = render(
      <LineChart label="Year" categories={categories} series={series} startAtZero />,
    );
    const [income, spending] = [...container.querySelectorAll('path')].map((path) =>
      path.getAttribute('d'),
    );

    expect(income).not.toContain('L');
    expect(spending?.match(/L/g)).toHaveLength(2);
  });

  it('should follow the mouse, but not while it drags or with a finger', () => {
    render(<LineChart label="Year" categories={categories} series={series} />);
    const slider = screen.getByRole('slider');
    const plot = plotOf(slider);

    fireEvent.pointerMove(plot, { clientX: 20, pointerType: 'mouse', buttons: 0 });
    expect(slider).toHaveValue('0');

    fireEvent.pointerMove(plot, { clientX: 290, pointerType: 'mouse', buttons: 1 });
    fireEvent.pointerMove(plot, { clientX: 290, pointerType: 'touch', buttons: 0 });
    expect(slider).toHaveValue('0');
  });

  it('should mark only the selected point and skip names with many categories', () => {
    const many = Array.from({ length: 24 }, (_, index) => `M${index}`);
    const { container } = render(
      <LineChart
        label="Month"
        categories={many}
        series={[{ id: 'a', label: 'A', color: 'blue', values: many.map((_, index) => index) }]}
      />,
    );

    expect(container.querySelectorAll('[style*="top"]')).toHaveLength(1);
    expect(screen.queryByText('M22')).not.toBeInTheDocument();
    expect(screen.getByText('M20')).toBeInTheDocument();
  });

  it('should work with no data', () => {
    render(<LineChart label="Year" categories={[]} series={[]} />);

    expect(screen.getByRole('slider')).toHaveValue('0');
  });
});
