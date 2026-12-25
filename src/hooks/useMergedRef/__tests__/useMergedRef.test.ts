import { renderHook } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { useMergedRef } from '../useMergedRef';

describe('useMergedRef', () => {
  it('assigns the node to an object ref', () => {
    const objectRef = { current: null as HTMLDivElement | null };
    const { result } = renderHook(() => useMergedRef<HTMLDivElement>(objectRef));
    const node = document.createElement('div');

    result.current(node);
    expect(objectRef.current).toBe(node);
  });

  it('calls a function ref with the node', () => {
    const fnRef = vi.fn();
    const { result } = renderHook(() => useMergedRef<HTMLDivElement>(fnRef));
    const node = document.createElement('div');

    result.current(node);
    expect(fnRef).toHaveBeenCalledWith(node);
  });

  it('updates every ref when merging multiple refs', () => {
    const objectRef = { current: null as HTMLDivElement | null };
    const fnRef = vi.fn();
    const { result } = renderHook(() => useMergedRef<HTMLDivElement>(objectRef, fnRef, undefined));
    const node = document.createElement('div');

    result.current(node);
    expect(objectRef.current).toBe(node);
    expect(fnRef).toHaveBeenCalledWith(node);
  });

  it('handles being called with null to clear refs', () => {
    const objectRef = { current: document.createElement('div') as HTMLDivElement | null };
    const { result } = renderHook(() => useMergedRef<HTMLDivElement>(objectRef));

    result.current(null);
    expect(objectRef.current).toBeNull();
  });

  it('should stay the same between renders so the refs are not called again', () => {
    const fnRef = vi.fn();
    const { result, rerender } = renderHook(() => useMergedRef<HTMLDivElement>(fnRef));
    const first = result.current;

    rerender();
    expect(result.current).toBe(first);
  });
});
