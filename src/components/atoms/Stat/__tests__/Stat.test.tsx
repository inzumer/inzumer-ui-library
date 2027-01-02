import { Stat } from '@components';
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

describe('Stat', () => {
  it('should show the number with its unit and detail', () => {
    render(<Stat label="Income" value="$10" unit="millions" detail="+2%" />);

    ['Income', '$10', 'millions', '+2%'].forEach((text) =>
      expect(screen.getByText(text)).toBeInTheDocument(),
    );
  });

  it('should leave out what it does not have', () => {
    const { container } = render(<Stat label="Towns" value="48" />);

    expect(container.querySelectorAll('p')).toHaveLength(2);
  });
});
