import { describe, expect, it } from 'vitest';
import { cn } from '../cn';

describe('cn', () => {
  it('joins plain string classes', () => {
    expect(cn('flex', 'items-center')).toBe('flex items-center');
  });

  it('drops falsy values', () => {
    expect(cn('flex', false, undefined, null, '', 'gap-2')).toBe('flex gap-2');
  });

  it('supports conditional object syntax', () => {
    expect(cn('flex', { 'items-center': true, hidden: false })).toBe('flex items-center');
  });

  it('resolves conflicting Tailwind utilities by keeping the last one', () => {
    expect(cn('p-2', 'p-4')).toBe('p-4');
  });

  it('lets a later className override an earlier conflicting one', () => {
    expect(cn('bg-red-500 text-white', 'bg-blue-500')).toBe('text-white bg-blue-500');
  });

  it.each([
    ['rounded-control', 'rounded-full'],
    ['rounded-full', 'rounded-card'],
    ['elevation-card', 'shadow-none'],
    ['shadow-md', 'elevation-overlay'],
    ['pb-safe-4', 'pb-6'],
    ['p-6', 'p-2'],
    ['transition-control', 'transition-panel'],
    ['transition-control', 'transition-none'],
    ['focus-ring', 'focus-ring--inset'],
    ['control-height--md', 'h-11'],
    ['control-height--md', 'touch-target'],
    ['touch-target', 'size-9'],
    ['touch-target--height', 'min-h-0'],
    ['transition-icon', 'transition-none'],
    ['font-semibold leading-none text-lg', 'panel__title'],
  ])('should replace %s with %s', (first, last) => {
    expect(cn(first, last)).toBe(last);
  });

  it.each([
    ['panel__title', 'text-sm'],
    ['control-height--md', 'w-full'],
    ['inline-center', 'justify-start'],
    ['panel', 'border-b-0'],
    ['focus-ring', 'focus-visible:ring-offset-0'],
    ['p-6', 'pb-safe-4'],
  ])('should keep %s when %s only changes a part of it', (grouped, single) => {
    expect(cn(grouped, single)).toBe(`${grouped} ${single}`);
  });
});
