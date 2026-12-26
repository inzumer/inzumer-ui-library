import { clsx, type ClassValue } from 'clsx';
import { extendTailwindMerge } from 'tailwind-merge';

const isSafeArea = (value: string): boolean => value.startsWith('safe-');

const twMerge = extendTailwindMerge<'focus-ring' | 'panel-description' | 'panel-title'>({
  extend: {
    theme: { radius: ['control', 'item', 'card', 'media'] },
    classGroups: {
      pt: [{ pt: [isSafeArea] }],
      pr: [{ pr: [isSafeArea] }],
      pb: [{ pb: [isSafeArea] }],
      pl: [{ pl: [isSafeArea] }],
      shadow: [
        'elevation-card',
        'elevation-floating',
        'elevation-overlay',
        'elevation-overlay--side',
      ],
      size: ['touch-target'],
      h: ['control-height--sm', 'control-height--md', 'control-height--lg'],
      'min-h': ['touch-target--height'],
      transition: ['transition-control', 'transition-icon', 'transition-panel'],
      'focus-ring': ['focus-ring', 'focus-ring--inset', 'focus-ring--peer'],
      'panel-description': ['panel__description'],
      'panel-title': ['panel__title'],
    },
    conflictingClassGroups: {
      'panel-description': ['font-size', 'leading', 'text-color'],
      'panel-title': ['font-size', 'leading', 'text-color', 'font-weight'],
    },
  },
});

export const cn = (...inputs: ClassValue[]): string => twMerge(clsx(inputs));
