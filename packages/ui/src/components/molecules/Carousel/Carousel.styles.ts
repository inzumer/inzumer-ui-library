import { cn } from '@utils';
import { cva } from 'class-variance-authority';
import { focusRingStyles } from '@styles/focus';

export const carouselStyles = 'relative flex flex-col gap-3';

export const carouselViewportStyles = 'relative';

export const carouselTrackStyles = [
  'flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-1 px-1 pb-2',
  'scrollbar-none [&::-webkit-scrollbar]:hidden',
  focusRingStyles,
].join(' ');

export const carouselSlideStyles = 'shrink-0 snap-start';

export const carouselSlideWidthStyles = 'w-[80%] sm:w-[45%] lg:w-[31%]';

export const carouselControlsStyles = 'grid grid-cols-[1fr_auto_1fr] items-center gap-3';

export const carouselSlotStyles = cva('row-start-1 flex min-w-0 items-center gap-3', {
  variants: {
    position: {
      start: 'col-start-1 justify-start',
      center: 'col-start-2 justify-center',
      end: 'col-start-3 justify-end',
    },
  },
});

export const carouselIndicatorsStyles = 'flex flex-wrap items-center justify-center gap-1';

export const carouselIndicatorStyles = [
  'flex h-6 min-w-6 items-center justify-center rounded-full',
  focusRingStyles,
].join(' ');

export const carouselDotStyles = cva(
  'block h-2 rounded-full bg-(--btn-primary-bg) transition-all duration-200 motion-reduce:transition-none',
  {
    variants: {
      active: {
        true: 'w-6',
        false: 'w-2 opacity-30 hover:opacity-60',
      },
    },
    defaultVariants: {
      active: false,
    },
  },
);

export const carouselCounterStyles =
  'flex h-11 items-center px-1 tracking-[0.2em] text-(--text-tertiary) tabular-nums';

export const carouselCounterCurrentStyles = 'text-(--text-primary)';

export const carouselButtonStyles = 'rounded-full shadow-md disabled:shadow-none';

const FADE_START = 'mask-l-from-[calc(100%-64px)] mask-l-to-100%';
const FADE_END = 'mask-r-from-[calc(100%-64px)] mask-r-to-100%';
const NO_FADE_ON_FOCUS = 'focus-visible:mask-none has-focus-visible:mask-none';

export interface CarouselFadeStyleProps {
  start: boolean;
  end: boolean;
}

/** Fades the cards out on each side that hides more of them, except while the keyboard is on them. */
export const carouselFadeStyles = ({ start, end }: CarouselFadeStyleProps): string =>
  cn(start && FADE_START, end && FADE_END, (start || end) && NO_FADE_ON_FOCUS);

const SIDES = {
  start: 'start-0',
  end: 'end-0',
};

export interface CarouselSideButtonStyleProps {
  side: keyof typeof SIDES;
  hidden: boolean;
}

/** A chevron over one side of the track; it leaves the page while nothing is hidden on that side. */
export const carouselSideButtonStyles = ({ side, hidden }: CarouselSideButtonStyleProps): string =>
  cn(
    'absolute top-[var(--carousel-buttons-top,50%)] z-10 h-11 w-11 -translate-y-1/2 rounded-full shadow-md',
    'bg-(--surface-secondary) text-(--text-link)',
    SIDES[side],
    hidden && 'invisible',
  );

export const carouselChevronStyles = 'h-5 w-5';

export const carouselSideChevronStyles = 'h-8 w-8';
