import { describe, expect, it } from 'vitest';
import { idAttributes } from '../ids';

describe('idAttributes', () => {
  it('returns the id twice: as id and as data-testid', () => {
    expect(idAttributes('cart-button-pay')).toStrictEqual({
      id: 'cart-button-pay',
      'data-testid': 'cart-button-pay',
    });
  });

  it('adds data-track only when a tracking name is given', () => {
    expect(idAttributes('cart-button-pay', 'cart.summary.button.pagar')).toStrictEqual({
      id: 'cart-button-pay',
      'data-testid': 'cart-button-pay',
      'data-track': 'cart.summary.button.pagar',
    });
    expect(idAttributes(undefined, 'cart.summary.button.pagar')).toStrictEqual({
      'data-track': 'cart.summary.button.pagar',
    });
  });

  it('returns nothing without an id or a tracking name', () => {
    expect(idAttributes()).toStrictEqual({});
    expect(idAttributes('', '')).toStrictEqual({});
  });
});
