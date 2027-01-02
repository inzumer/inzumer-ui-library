import { cn } from '@utils';
import { scrollbarStyles } from '@styles/scrollbar';

export const marqueeStyles = 'flex items-center gap-2';

export const marqueeViewportStyles = (animated: boolean): string =>
  cn('min-w-0 flex-1', animated ? 'overflow-hidden' : ['overflow-x-auto', scrollbarStyles]);

export const marqueeTrackStyles = 'flex w-max';

export const marqueeGroupStyles =
  'flex shrink-0 items-center gap-(--marquee-gap) pr-(--marquee-gap)';

export const marqueeButtonStyles = 'shrink-0';
