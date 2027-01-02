import { cn } from '@utils';

export const barChartListStyles = 'list-none';

export const barChartItemStyles = 'py-2';

export interface BarChartRowStyleProps {
  highlighted?: boolean | undefined;
}

export const barChartRowStyles = ({ highlighted }: BarChartRowStyleProps): string =>
  cn('flex justify-between gap-3 text-(--text-primary)', highlighted && 'font-bold');

export const barChartValueStyles = 'shrink-0 font-bold tabular-nums';

export const barChartTrackStyles = 'relative mt-1 h-2.5';

export const barChartBarStyles =
  'block h-full rounded-r-sm transition-[width] duration-200 ease-out forced-color-adjust-none motion-reduce:transition-none';

export const barChartReferenceStyles =
  'absolute -inset-y-1 w-0.5 bg-(--text-primary) ring-2 ring-(--surface-primary) forced-color-adjust-none';
