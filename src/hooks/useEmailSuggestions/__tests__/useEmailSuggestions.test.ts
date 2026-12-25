import { renderHook } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { useEmailSuggestions } from '../useEmailSuggestions';

describe('useEmailSuggestions', () => {
  it('suggests common domains that match the typed domain prefix', () => {
    const { result } = renderHook(() => useEmailSuggestions('ana@gm'));

    expect(result.current).toEqual(['ana@gmail.com']);
  });

  it('suggests all configured domains after the at sign', () => {
    const { result } = renderHook(() => useEmailSuggestions('ana@'));

    expect(result.current).toEqual([
      'ana@gmail.com',
      'ana@outlook.com',
      'ana@hotmail.com',
      'ana@yahoo.com',
      'ana@icloud.com',
    ]);
  });

  it('supports custom domains, case-insensitive matching and a result limit', () => {
    const { result } = renderHook(() =>
      useEmailSuggestions('ana@EX', { domains: ['example.com', 'extra.com'], limit: 1 }),
    );

    expect(result.current).toEqual(['ana@example.com']);
  });

  it('does not suggest an exact domain or an email without a local part', () => {
    const exactDomain = renderHook(() => useEmailSuggestions('ana@gmail.com'));
    const missingLocalPart = renderHook(() => useEmailSuggestions('@gm'));

    expect(exactDomain.result.current).toEqual([]);
    expect(missingLocalPart.result.current).toEqual([]);
  });

  it('ignores malformed email values', () => {
    const multipleAtSigns = renderHook(() => useEmailSuggestions('ana@@gm'));
    const whitespace = renderHook(() => useEmailSuggestions('ana @gm'));
    const noAtSign = renderHook(() => useEmailSuggestions('ana'));

    expect(multipleAtSigns.result.current).toEqual([]);
    expect(whitespace.result.current).toEqual([]);
    expect(noAtSign.result.current).toEqual([]);
  });
});
