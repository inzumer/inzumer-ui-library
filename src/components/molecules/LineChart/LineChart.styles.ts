import { cn } from '@utils';

export const lineChartBodyStyles = 'mt-4 grid grid-cols-[auto_minmax(0,1fr)] gap-x-2 gap-y-2';

export const lineChartTicksStyles =
  'flex h-56 flex-col-reverse justify-between text-right text-xs tabular-nums text-(--text-primary)';

export const lineChartTickStyles = 'flex h-0 items-center justify-end whitespace-nowrap';

export const lineChartPlotStyles = 'relative h-56';

export const lineChartInputStyles =
  'peer absolute inset-y-0 z-10 m-0 h-full cursor-crosshair touch-pan-y opacity-0';

export const lineChartFocusStyles =
  'pointer-events-none absolute inset-0 rounded-item focus-ring--peer';

export const lineChartSvgStyles = 'absolute inset-0 size-full overflow-visible';

export const lineChartCursorStyles = 'absolute inset-y-0 border-l border-(--input-border)';

export const lineChartPointStyles =
  'absolute -translate-x-1/2 -translate-y-1/2 ring-2 ring-(--surface-primary)';

export const lineChartCategoriesStyles =
  'col-start-2 grid auto-cols-fr grid-flow-col text-xs text-(--text-primary)';

export interface LineChartCategoryStyleProps {
  selected: boolean;
}

export const lineChartCategoryStyles = ({ selected }: LineChartCategoryStyleProps): string =>
  cn('flex min-w-0 justify-center whitespace-nowrap', selected && 'font-bold');
