import { chartScale } from '@utils';
import { describe, expect, it } from 'vitest';

describe('chartScale', () => {
  it('should leave space below the lowest value and use round steps', () => {
    expect(chartScale([2120, 2650]).ticks).toEqual([1800, 2000, 2200, 2400, 2600, 2800]);
  });

  it('should never go below zero with only positive values', () => {
    expect(chartScale([1, 9]).min).toBe(0);
  });

  it('should include zero when asked', () => {
    expect(chartScale([40, 90], { startAtZero: true }).ticks).toEqual([0, 50, 100]);
    expect(chartScale([-130, 60], { startAtZero: true }).ticks).toEqual([
      -150, -100, -50, 0, 50, 100,
    ]);
  });

  it('should keep decimals clean', () => {
    expect(chartScale([0.1, 0.3], { startAtZero: true }).ticks).toEqual([0, 0.1, 0.2, 0.3]);
  });

  it('should work with equal, zero or no values', () => {
    [[5, 5], [0], [], [-3]].forEach((values) => {
      const { min, max, ticks } = chartScale(values);

      expect(max).toBeGreaterThan(min);
      expect(ticks.length).toBeGreaterThan(1);
    });
  });

  it('should give the position of a value', () => {
    expect(chartScale([0, 100], { startAtZero: true }).toPercent(25)).toBe(25);
  });
});
