import { cn } from '@utils';

export const filterStyles = 'relative';

export const filterTrackStyles = [
  'flex gap-2 overflow-x-auto scroll-px-1 px-1 py-1',
  'scrollbar-none [&::-webkit-scrollbar]:hidden',
].join(' ');

export const filterChipStyles = 'shrink-0';

const SIDES = {
  start: 'left-0 justify-start bg-linear-to-r',
  end: 'right-0 justify-end bg-linear-to-l',
};

export interface FilterEdgeStyleProps {
  side: keyof typeof SIDES;
}

export const filterEdgeStyles = ({ side }: FilterEdgeStyleProps): string =>
  cn(
    'pointer-events-none absolute inset-y-0 flex w-16 items-center from-(--filter-fade,var(--surface-primary)) to-transparent',
    SIDES[side],
  );

export const filterButtonStyles = 'pointer-events-auto rounded-full elevation-floating';

export const filterChevronStyles = 'h-5 w-5';
