import { focusRingStyles } from '@styles/focus';

export const chipStyles = [
  'transition',
  focusRingStyles,
  'disabled:cursor-not-allowed disabled:opacity-50',
].join(' ');

export const chipPressedStyles = 'ring-2 ring-inset ring-current';

export const chipIdleStyles = 'hover:brightness-95';
