import { Figure } from '@components';
import { render, screen } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';

describe('Figure', () => {
  it('should be named by its title and show its texts', () => {
    render(
      <Figure
        title="Spending"
        titleAs="h2"
        unit="Millions"
        summary="It grew."
        notes={[{ label: 'Source:', content: 'Treasury.' }]}
      >
        chart
      </Figure>,
    );

    expect(screen.getByRole('figure', { name: 'Spending' })).toHaveTextContent(
      'SpendingMillionsIt grew.chartSource: Treasury.',
    );
    expect(screen.getByRole('heading', { level: 2 })).toHaveTextContent('Spending');
    expect(screen.queryByRole('button')).not.toBeInTheDocument();
  });

  it('should show and hide the table', async () => {
    render(
      <Figure
        title="Spending"
        tableButtonId="spending-table"
        tableButtonTrack="place.spending.button.table"
        table={{
          columns: ['Area', 'Amount'],
          rows: [['Health', '330']],
          showLabel: 'See table',
          hideLabel: 'Hide table',
        }}
      />,
    );
    const button = screen.getByRole('button', { name: 'See table' });

    expect(button).toHaveAttribute('data-testid', 'spending-table');
    expect(button).toHaveAttribute('data-track', 'place.spending.button.table');
    expect(button).toHaveAttribute('aria-expanded', 'false');

    await userEvent.click(button);

    expect(screen.getByRole('table', { name: 'Spending' })).toBeInTheDocument();
    expect(screen.getByRole('row', { name: 'Health 330' })).toBeInTheDocument();

    await userEvent.click(screen.getByRole('button', { name: 'Hide table' }));

    expect(screen.queryByRole('table')).not.toBeInTheDocument();
  });
});
