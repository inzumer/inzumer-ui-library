import { forwardRef, type HTMLAttributes, type ReactNode } from 'react';
import { ChartLegend, type ChartLegendItem } from '@components/atoms/ChartLegend';
import {
  columnChartBarStyles,
  columnChartCategoryStyles,
  columnChartItemStyles,
  columnChartListStyles,
  columnChartPlotStyles,
  columnChartValueStyles,
  columnChartZeroStyles,
} from './ColumnChart.styles';

export interface ColumnChartItem {
  id: string;
  label: ReactNode;
  value: number | null;
}

export type ColumnChartProps = HTMLAttributes<HTMLDivElement> & {
  items: readonly ColumnChartItem[];
  label: string;
  color?: string;
  negativeColor?: string;
  positiveLabel?: ReactNode;
  negativeLabel?: ReactNode;
  formatValue?: (value: number) => string;
  emptyLabel?: string;
};

export const ColumnChart = forwardRef<HTMLDivElement, ColumnChartProps>(
  (
    {
      items,
      label,
      color = 'var(--btn-primary-bg)',
      negativeColor = color,
      positiveLabel,
      negativeLabel,
      formatValue = String,
      emptyLabel = '–',
      ...props
    },
    ref,
  ) => {
    const values = items.map(({ value }) => value ?? 0);
    const highest = Math.max(0, ...values);
    const span = highest - Math.min(0, ...values) || 1;
    const topOf = (value: number): number => ((highest - value) / span) * 100;
    const legend: ChartLegendItem[] = [
      { id: 'positive', label: positiveLabel, color },
      { id: 'negative', label: negativeLabel, color: negativeColor },
    ].filter((item) => Boolean(item.label));

    return (
      <div ref={ref} {...props}>
        {legend.length > 0 && <ChartLegend items={legend} />}
        <ol aria-label={label} className={columnChartListStyles}>
          {items.map(({ id, label: name, value }) => {
            const amount = value ?? 0;
            const negative = amount < 0;

            return (
              <li key={id} className={columnChartItemStyles}>
                <span className={columnChartCategoryStyles}>{name}</span>
                <div className={columnChartPlotStyles}>
                  <span
                    aria-hidden="true"
                    className={columnChartBarStyles({ negative })}
                    style={{
                      top: `${topOf(Math.max(0, amount))}%`,
                      height: `${(Math.abs(amount) / span) * 100}%`,
                      backgroundColor: negative ? negativeColor : color,
                    }}
                  />
                  <span
                    aria-hidden="true"
                    className={columnChartZeroStyles}
                    style={{ top: `${topOf(0)}%` }}
                  />
                  <span
                    className={columnChartValueStyles({ negative })}
                    style={{ top: `${topOf(amount)}%` }}
                  >
                    {value === null ? emptyLabel : formatValue(value)}
                  </span>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    );
  },
);

ColumnChart.displayName = 'ColumnChart';
