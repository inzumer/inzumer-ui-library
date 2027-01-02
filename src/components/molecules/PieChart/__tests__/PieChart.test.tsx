import { PieChart } from '@components';
import { render, screen } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';

const items = [
  {
    id: 'education',
    label: 'Education',
    value: 60,
    buttonId: 'open-education',
    track: 'place.spending.button.education',
    parts: [
      { id: 'primary', label: 'Primary', value: 45 },
      { id: 'secondary', label: 'Secondary', value: 15 },
    ],
  },
  { id: 'health', label: 'Health', value: 40, color: 'pink' },
  { id: 'none', label: 'Nothing', value: 0 },
];

const props = {
  items,
  label: 'Spending',
  colors: ['red', 'blue'] as const,
  backLabel: 'Back',
};

const rows = () => screen.getAllByRole('listitem').map((item) => item.textContent);

describe('PieChart', () => {
  it('should show the total and the share of each part', () => {
    const { container } = render(<PieChart {...props} />);

    expect(screen.getByText('100')).toBeInTheDocument();
    expect(rows()).toEqual(['Education 6060%', 'Health 4040%']);
    expect(container.querySelector('path[fill="pink"]')).toBeInTheDocument();
  });

  it('should open a part, go back and keep the focus', async () => {
    const onPathChange = vi.fn();
    render(
      <PieChart
        {...props}
        onPathChange={onPathChange}
        backId="back"
        backTrack="place.spending.button.back"
      />,
    );
    const open = screen.getByRole('button', { name: /Education/ });

    expect(open).toHaveAttribute('data-testid', 'open-education');
    expect(open).toHaveAttribute('data-track', 'place.spending.button.education');

    await userEvent.click(open);

    const back = screen.getByRole('button', { name: 'Back' });
    expect(rows()).toEqual(['Primary 4575%', 'Secondary 1525%']);
    expect(back).toHaveFocus();
    expect(back).toHaveAttribute('data-testid', 'back');
    expect(back).toHaveAttribute('data-track', 'place.spending.button.back');
    expect(onPathChange).toHaveBeenLastCalledWith(['education']);

    await userEvent.click(back);

    expect(screen.getByRole('button', { name: /Education/ })).toHaveFocus();
    expect(onPathChange).toHaveBeenLastCalledWith([]);
  });

  it('should open a part from its slice and fade the others', async () => {
    const { container } = render(<PieChart {...props} />);
    const slices = () => container.querySelectorAll('svg > path[d^="M50 50"]');

    await userEvent.hover(slices()[1] as Element);
    expect(slices()[0]).toHaveClass('opacity-40');

    await userEvent.unhover(slices()[1] as Element);
    expect(slices()[0]).not.toHaveClass('opacity-40');

    await userEvent.click(slices()[0] as Element);
    expect(screen.getByText('Primary')).toBeInTheDocument();
  });

  it('should follow the path of the parent and ignore an unknown one', () => {
    const { rerender } = render(<PieChart {...props} path={['education']} />);

    expect(screen.getByText('Primary')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Back' })).not.toHaveFocus();

    rerender(<PieChart {...props} path={['unknown']} />);

    expect(screen.getByText('Education')).toBeInTheDocument();
  });

  it('should mix the colors between the first and the last part', () => {
    const { container } = render(<PieChart {...props} path={['education']} />);

    expect(
      [...container.querySelectorAll('path[d^="M50 50"]')].map((path) => path.getAttribute('fill')),
    ).toEqual(['color-mix(in oklab, red, blue 0%)', 'color-mix(in oklab, red, blue 100%)']);
  });

  it('should fade the other slices from the list', async () => {
    const { container } = render(<PieChart {...props} />);

    await userEvent.hover(screen.getByText('Health'));
    expect(container.querySelectorAll('path.opacity-40')).toHaveLength(1);

    await userEvent.unhover(screen.getByText('Health'));
    expect(container.querySelectorAll('path.opacity-40')).toHaveLength(0);
  });

  it('should draw a whole circle with a single part', () => {
    const { container } = render(
      <PieChart {...props} items={[{ id: 'a', label: 'A', value: 5 }]} />,
    );

    expect(container.querySelector('path[d^="M50 50"]')).toHaveAttribute(
      'd',
      expect.stringContaining('A50 50 0 1 1'),
    );
    expect(rows()).toEqual(['A 5100%']);
  });
});
