import { forwardRef, type HTMLAttributes, type ReactNode } from 'react';
import { ChartLegend } from '@components/atoms/ChartLegend';
import {
  barChartBarStyles,
  barChartItemStyles,
  barChartListStyles,
  barChartReferenceStyles,
  barChartRowStyles,
  barChartTrackStyles,
  barChartValueStyles,
} from './BarChart.styles';

export interface BarChartItem {
  id: string;
  label: ReactNode;
  value: number | null;
  color?: string;
  highlighted?: boolean;
}

export interface BarChartReference {
  label: ReactNode;
  value: number;
}

export type BarChartProps = HTMLAttributes<HTMLDivElement> & {
  items: readonly BarChartItem[];
  label: string;
  color?: string;
  formatValue?: (value: number) => string;
  emptyLabel?: string;
  reference?: BarChartReference;
};

export const BarChart = forwardRef<HTMLDivElement, BarChartProps>(
  (
    {
      items,
      label,
      color = 'var(--btn-primary-bg)',
      formatValue = String,
      emptyLabel = '–',
      reference,
      ...props
    },
    ref,
  ) => {
    const longest = Math.max(...items.map(({ value }) => value ?? 0), reference?.value ?? 0);
    const widthOf = (value: number): string =>
      `${longest > 0 ? (Math.max(0, value) / longest) * 100 : 0}%`;

    return (
      <div ref={ref} {...props}>
        {reference && (
          <ChartLegend
            items={[
              {
                id: 'reference',
                label: reference.label,
                value: formatValue(reference.value),
                color: 'var(--text-primary)',
                shape: 'line',
              },
            ]}
          />
        )}
        <ul aria-label={label} className={barChartListStyles}>
          {items.map(({ id, label: name, value, color: own = color, highlighted }) => (
            <li key={id} className={barChartItemStyles}>
              <div className={barChartRowStyles({ highlighted })}>
                <span>{name}</span>
                <span className={barChartValueStyles}>
                  {value === null ? emptyLabel : formatValue(value)}
                </span>
              </div>
              <div aria-hidden="true" className={barChartTrackStyles}>
                <span
                  className={barChartBarStyles}
                  style={{ width: widthOf(value ?? 0), backgroundColor: own }}
                />
                {reference && (
                  <span
                    className={barChartReferenceStyles}
                    style={{ left: widthOf(reference.value) }}
                  />
                )}
              </div>
            </li>
          ))}
        </ul>
      </div>
    );
  },
);

BarChart.displayName = 'BarChart';
