import { SPECIALTIES, SpecialtyIcon } from '@components';
import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

describe('SpecialtyIcon', () => {
  it('should draw every specialty hidden from assistive tech', () => {
    for (const specialty of SPECIALTIES) {
      const { container, unmount } = render(<SpecialtyIcon specialty={specialty} />);
      const svg = container.querySelector('svg');

      expect(svg).toHaveAttribute('aria-hidden', 'true');
      expect(svg?.querySelectorAll('path').length).toBeGreaterThan(0);
      unmount();
    }
  });

  it('should take the current color and any svg prop', () => {
    const { container } = render(<SpecialtyIcon specialty="dentistry" className="size-5" />);

    expect(container.querySelector('svg')).toHaveAttribute('stroke', 'currentColor');
    expect(container.querySelector('svg')).toHaveClass('size-5');
  });
});
