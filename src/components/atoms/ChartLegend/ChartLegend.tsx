import { cn } from '@utils';
import { forwardRef, type HTMLAttributes, type ReactNode } from 'react';
import {
  chartLegendItemStyles,
  chartLegendStyles,
  chartLegendValueStyles,
  chartMarkColor,
  chartMarkStyles,
  type ChartShape,
} from './ChartLegend.styles';

export type { ChartShape } from './ChartLegend.styles';

export interface ChartLegendItem {
  id: string;
  label: ReactNode;
  color: string;
  value?: ReactNode;
  shape?: ChartShape | undefined;
}

export type ChartLegendProps = HTMLAttributes<HTMLUListElement> & {
  items: readonly ChartLegendItem[];
  heading?: ReactNode;
};

export const ChartLegend = forwardRef<HTMLUListElement, ChartLegendProps>(
  ({ items, heading, className, ...props }, ref) => (
    <ul ref={ref} className={cn(chartLegendStyles, className)} {...props}>
      {heading && <li className={cn(chartLegendItemStyles, chartLegendValueStyles)}>{heading}</li>}
      {items.map(({ id, label, color, value, shape }) => (
        <li key={id} className={chartLegendItemStyles}>
          <span
            aria-hidden="true"
            className={chartMarkStyles({ shape })}
            style={chartMarkColor(color, shape)}
          />
          <span>
            {label} {value !== undefined && <b className={chartLegendValueStyles}>{value}</b>}
          </span>
        </li>
      ))}
    </ul>
  ),
);

ChartLegend.displayName = 'ChartLegend';
