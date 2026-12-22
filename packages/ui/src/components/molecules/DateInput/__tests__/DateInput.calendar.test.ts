import { describe, expect, it } from 'vitest';
import {
  addMonths,
  addYears,
  clampDate,
  dateForKey,
  isIsoDate,
  navigableRange,
  startOfWeek,
  todayIso,
  weeksOfMonth,
  yearsOfRange,
} from '../DateInput.calendar';

describe('DateInput calendar', () => {
  it('tells real dates from impossible ones', () => {
    expect(isIsoDate('2024-02-29')).toBe(true);
    expect(isIsoDate('2026-02-29')).toBe(false);
    expect(isIsoDate('2026-13-01')).toBe(false);
    expect(isIsoDate('')).toBe(false);
  });

  it('uses the local day as today', () => {
    expect(todayIso(new Date(2026, 0, 5, 23, 59))).toBe('2026-01-05');
  });

  it('keeps the day when moving by months, or the last one of a shorter month', () => {
    expect(addMonths('2026-01-31', 1)).toBe('2026-02-28');
    expect(addMonths('2026-01-15', -1)).toBe('2025-12-15');
    expect(addYears('2024-02-29', 1)).toBe('2025-02-28');
  });

  it('starts the week on the given day', () => {
    expect(startOfWeek('2026-12-22', 1)).toBe('2026-12-21');
    expect(startOfWeek('2026-12-22', 0)).toBe('2026-12-20');
  });

  it('always shows six weeks', () => {
    const weeks = weeksOfMonth('2027-02-10', 1);
    expect(weeks).toHaveLength(6);
    expect(weeks[0]?.[0]).toBe('2027-02-01');
    expect(weeks[5]?.[6]).toBe('2027-03-14');
  });

  it('clamps to the limits', () => {
    const range = { min: '2026-12-10', max: '2026-12-20' };
    expect(clampDate('2026-01-01', range)).toBe('2026-12-10');
    expect(clampDate('2027-01-01', range)).toBe('2026-12-20');
    expect(clampDate('2026-12-15', range)).toBe('2026-12-15');
  });

  it('builds a wide range around today, moved by the given limits', () => {
    expect(navigableRange('2026-12-22', {})).toEqual({ min: '1906-01-01', max: '2046-12-31' });
    expect(navigableRange('2026-12-22', { max: '2000-06-01' }).min).toBe('1880-01-01');
    expect(navigableRange('2026-12-22', { min: '2030-06-01' }).max).toBe('2050-12-31');
  });

  it('lists every year of the range', () => {
    expect(
      yearsOfRange('2026-12-22', { min: '2024-05-01', max: '2026-12-22' }).map((date) =>
        date.slice(0, 4),
      ),
    ).toEqual(['2024', '2025', '2026']);
  });

  it.each([
    ['days', 'ArrowLeft', '2026-12-21'],
    ['days', 'ArrowRight', '2026-12-23'],
    ['days', 'ArrowUp', '2026-12-15'],
    ['days', 'ArrowDown', '2026-12-29'],
    ['days', 'Home', '2026-12-21'],
    ['days', 'End', '2026-12-27'],
    ['days', 'PageUp', '2026-11-22'],
    ['days', 'PageDown', '2027-01-22'],
    ['months', 'ArrowLeft', '2026-11-22'],
    ['months', 'ArrowRight', '2027-01-22'],
    ['months', 'ArrowUp', '2026-09-22'],
    ['months', 'ArrowDown', '2027-03-22'],
    ['months', 'PageUp', '2025-12-22'],
    ['months', 'PageDown', '2027-12-22'],
    ['years', 'ArrowLeft', '2025-12-22'],
    ['years', 'ArrowRight', '2027-12-22'],
    ['years', 'ArrowUp', '2022-12-22'],
    ['years', 'ArrowDown', '2030-12-22'],
    ['years', 'PageUp', '2016-12-22'],
    ['years', 'PageDown', '2036-12-22'],
    ['days', 'a', null],
  ] as const)('in %s, %s moves to %s', (view, key, expected) => {
    expect(dateForKey(view, key, '2026-12-22', 1)).toBe(expected);
  });
});
