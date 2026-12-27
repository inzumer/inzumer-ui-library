import { cn } from '@utils';

export const carouselStyles = 'relative flex flex-col gap-3';

export const carouselViewportStyles = 'relative';

export const carouselTrackStyles = [
  'flex snap-x snap-mandatory gap-[var(--carousel-gap,theme(spacing.4))] overflow-x-auto',
  '-mt-3 -mb-3 pt-3 pb-5',
  'mx-[calc(var(--carousel-bleed,0px)*-1)] scroll-px-[var(--carousel-bleed,theme(spacing.1))] px-[var(--carousel-bleed,theme(spacing.1))]',
  'scrollbar-none [&::-webkit-scrollbar]:hidden',
  'focus-ring--inset',
].join(' ');

export const carouselSlideStyles = 'shrink-0 snap-start';

export const carouselSlideWidthStyles = 'w-[80%] sm:w-[45%] lg:w-[31%]';

export const carouselControlsStyles = 'grid grid-cols-[1fr_auto_1fr] items-center gap-3';

const POSITIONS = {
  start: 'col-start-1 justify-start',
  center: 'col-start-2 justify-center',
  end: 'col-start-3 justify-end',
};

export interface CarouselSlotStyleProps {
  position: keyof typeof POSITIONS;
}

export const carouselSlotStyles = ({ position }: CarouselSlotStyleProps): string =>
  cn('row-start-1 flex min-w-0 items-center gap-3', POSITIONS[position]);

export const carouselIndicatorsStyles = 'flex flex-wrap items-center justify-center gap-1';

export const carouselIndicatorStyles = [
  'flex h-6 min-w-6 items-center justify-center rounded-full',
  'focus-ring',
].join(' ');

export interface CarouselDotStyleProps {
  active?: boolean | undefined;
}

export const carouselDotStyles = ({ active }: CarouselDotStyleProps): string =>
  cn(
    'block h-2 rounded-full bg-(--btn-primary-bg) transition-all duration-200 motion-reduce:transition-none',
    active ? 'w-6' : 'w-2 opacity-30 hover:opacity-60',
  );

export const carouselCounterStyles =
  'flex touch-target--height items-center px-1 tracking-[0.2em] text-(--text-tertiary) tabular-nums';

export const carouselCounterCurrentStyles = 'text-(--text-primary)';

export const carouselButtonStyles = 'rounded-full elevation-floating disabled:shadow-none';

const FADE_START = 'mask-l-from-[calc(100%-64px-var(--carousel-bleed,0px))] mask-l-to-100%';
const FADE_END = 'mask-r-from-[calc(100%-64px-var(--carousel-bleed,0px))] mask-r-to-100%';
const NO_FADE_ON_FOCUS = 'focus-visible:mask-none has-focus-visible:mask-none';

export interface CarouselFadeStyleProps {
  start: boolean;
  end: boolean;
}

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

export const carouselSideButtonStyles = ({ side, hidden }: CarouselSideButtonStyleProps): string =>
  cn(
    'absolute top-[var(--carousel-buttons-top,50%)] z-10 touch-target -translate-y-1/2 rounded-full elevation-floating',
    'bg-(--surface-secondary) text-[var(--carousel-buttons-color,var(--text-link))]',
    SIDES[side],
    hidden && 'invisible',
  );

export const carouselChevronStyles = 'h-5 w-5';

export const carouselSideChevronStyles = 'h-8 w-8';
