import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Skeleton } from '../Skeleton';

describe('Skeleton', () => {
  it('renders a labeled loading status with dimensions', () => {
    render(<Skeleton label="Loading profile" width={80} height={80} shape="circle" />);
    expect(screen.getByRole('status', { name: 'Loading profile' })).toHaveStyle({
      width: '80px',
      height: '80px',
    });
  });
  it('can be decorative and static', () => {
    const { container } = render(<Skeleton label="" animation="none" />);
    expect(container.firstChild).toHaveAttribute('aria-hidden', 'true');
    expect(container.firstChild).toHaveClass('animate-none');
  });
});
