import { describe, expect, it } from 'vitest';
import { idAttributes } from '../ids';

describe('idAttributes', () => {
  it('returns the id as id, data-testid and data-track', () => {
    expect(idAttributes('cart-button-pay')).toStrictEqual({
      id: 'cart-button-pay',
      'data-testid': 'cart-button-pay',
      'data-track': 'cart-button-pay',
    });
  });

  it('returns nothing without an id', () => {
    expect(idAttributes()).toStrictEqual({});
    expect(idAttributes('')).toStrictEqual({});
  });
});
