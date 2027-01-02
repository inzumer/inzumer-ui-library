import { cn } from '@utils';

export const chartLegendStyles = 'flex list-none flex-wrap gap-x-5 gap-y-1 text-sm';

export const chartLegendItemStyles = 'flex items-center gap-2 text-(--text-primary)';

export const chartLegendValueStyles = 'font-bold tabular-nums';

const SHAPES = {
  square: 'size-3',
  circle: 'size-3 rounded-full',
  diamond: 'size-2.5 rotate-45',
  ring: 'size-3 rounded-full border-2 bg-(--surface-primary)',
  frame: 'size-3 border-2 bg-(--surface-primary)',
  line: 'h-4 w-0.5',
};

export type ChartShape = keyof typeof SHAPES;

export interface ChartMarkStyleProps {
  shape?: ChartShape | undefined;
  className?: string | undefined;
}

export const chartMarkStyles = ({ shape = 'square', className }: ChartMarkStyleProps): string =>
  cn('block shrink-0 forced-color-adjust-none', SHAPES[shape], className);

const HOLLOW: readonly ChartShape[] = ['ring', 'frame'];

export const chartMarkColor = (color: string, shape: ChartShape = 'square') =>
  HOLLOW.includes(shape) ? { borderColor: color } : { backgroundColor: color };
