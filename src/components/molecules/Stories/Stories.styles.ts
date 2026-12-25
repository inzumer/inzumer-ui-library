import { cn } from '@utils';

export interface StoriesOverlayStyleProps {
  visible?: boolean | undefined;
}

export const storiesOverlayStyles = ({ visible }: StoriesOverlayStyleProps): string =>
  cn('panel__backdrop transition-panel', 'items-center', visible ? 'opacity-100' : 'opacity-0');

export interface StoriesPanelStyleProps {
  visible?: boolean | undefined;
  className?: string | undefined;
}

export const storiesPanelStyles = ({ visible, className }: StoriesPanelStyleProps): string =>
  cn(
    'relative flex h-dvh w-full flex-col overflow-hidden overscroll-contain bg-(--stories-surface,#000) text-(--stories-text,#fff)',
    'sm:h-[min(90dvh,540px)] sm:w-auto sm:aspect-9/16 sm:rounded-media sm:elevation-overlay',
    'transition-panel',
    'focus-visible:outline-hidden',
    visible ? 'scale-100 opacity-100' : 'scale-95 opacity-0',
    className,
  );

export const storiesSlideStyles = 'absolute inset-0 isolate flex flex-col';

export const storiesImageStyles = 'absolute inset-0 -z-20 h-full w-full';

export const storiesScrimStyles = [
  'pointer-events-none absolute inset-0 -z-10',
  'bg-[linear-gradient(to_bottom,var(--stories-scrim-top,rgb(0_0_0/0.55)),transparent_22%,transparent_50%,var(--stories-scrim,rgb(0_0_0/0.8)))]',
].join(' ');

export const storiesHeaderStyles = [
  'relative z-20 flex flex-col gap-2 px-3 pt-safe-2',
  'pl-safe-2 pr-safe-2',
].join(' ');

export const storiesBarsStyles = 'flex gap-1';

export const storiesBarStyles =
  'h-1 flex-1 overflow-hidden rounded-full bg-(--stories-track,rgb(255_255_255/0.4))';

export const storiesBarFillStyles = 'block h-full w-full origin-left bg-current';

export const storiesControlsStyles = 'flex items-center justify-end gap-1';

export const storiesControlStyles = [
  'touch-target rounded-full text-inherit hover:bg-(--stories-hover,rgb(255_255_255/0.15)) hover:text-inherit',
  'focus-visible:ring-(--stories-text,#fff)',
].join(' ');

export const storiesNavStyles = 'absolute inset-0 z-0 flex';

export const storiesNavButtonStyles = [
  'h-full cursor-pointer touch-manipulation select-none bg-transparent',
  'focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-(--stories-text,#fff)',
].join(' ');

export const storiesPreviousStyles = 'w-1/3';

export const storiesNextStyles = 'w-2/3';

export const storiesContentStyles = [
  'pointer-events-none relative z-10 mt-auto flex flex-col items-start gap-2 px-5',
  'pb-safe-4 pl-safe-3 pr-safe-3',
].join(' ');

export const storiesTitleStyles = 'text-inherit';

export const storiesDescriptionStyles = 'text-inherit opacity-90';

export const storiesActionStyles = 'pointer-events-auto mt-2';
