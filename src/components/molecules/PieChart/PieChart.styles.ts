import { cn } from '@utils';

const FADE = 'transition-opacity duration-200 motion-reduce:transition-none starting:opacity-0';

export const pieChartContentStyles = cn('flex flex-wrap items-center gap-6', FADE);

export const pieChartHeaderStyles =
  'mb-4 flex flex-wrap items-center justify-between gap-x-4 gap-y-2';

export const pieChartDrawingStyles = 'mx-auto size-56 shrink-0 overflow-visible';

export interface PieChartSliceStyleProps {
  faded: boolean;
  clickable: boolean;
}

export const pieChartSliceStyles = ({ faded, clickable }: PieChartSliceStyleProps): string =>
  cn(
    'stroke-(--surface-primary) stroke-2 transition-opacity duration-200 forced-color-adjust-none motion-reduce:transition-none',
    faded && 'opacity-40',
    clickable && 'cursor-pointer',
  );

export const pieChartOutlineStyles = 'fill-none stroke-(--input-border)';

export const pieChartListStyles = 'min-w-60 flex-1 list-none';

export interface PieChartRowStyleProps {
  clickable?: boolean | undefined;
  active?: boolean | undefined;
}

export const pieChartRowStyles = ({ clickable, active }: PieChartRowStyleProps): string =>
  cn(
    'flex min-h-11 w-full items-center gap-3 rounded-item px-2 py-1 text-left text-(--text-primary)',
    active && 'bg-(--btn-ghost-bg-hover)',
    clickable && 'cursor-pointer focus-ring transition-control',
  );

export const pieChartNameStyles = 'min-w-0 flex-1';

export const pieChartValueStyles = 'block text-sm tabular-nums text-(--text-secondary)';

export const pieChartShareStyles = 'shrink-0 font-bold tabular-nums';

export const pieChartArrowStyles = 'w-5 shrink-0';
