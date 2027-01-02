import { cn } from '@utils';

export const columnChartListStyles = 'mt-2 grid h-60 list-none auto-cols-fr grid-flow-col';

export const columnChartItemStyles = 'flex min-w-0 flex-col-reverse items-stretch text-center';

export const columnChartCategoryStyles = 'text-xs text-(--text-primary)';

export const columnChartPlotStyles = 'relative my-6 flex-1';

export const columnChartZeroStyles = 'absolute inset-x-0 border-t border-(--input-border)';

export interface ColumnChartBarStyleProps {
  negative: boolean;
}

export const columnChartBarStyles = ({ negative }: ColumnChartBarStyleProps): string =>
  cn(
    'absolute inset-x-1/5 mx-auto max-w-9 forced-color-adjust-none',
    negative ? 'rounded-b-sm' : 'rounded-t-sm',
  );

export const columnChartValueStyles = ({ negative }: ColumnChartBarStyleProps): string =>
  cn(
    'absolute left-1/2 -translate-x-1/2 whitespace-nowrap text-xs font-bold tabular-nums text-(--text-primary)',
    negative ? 'pt-1' : '-translate-y-full pb-1',
  );
