import type { ChartScale } from '@utils';
import { lineChartSvgStyles } from './LineChart.styles';

export interface LineChartSeries {
  id: string;
  label: string;
  color: string;
  values: readonly (number | null)[];
}

export interface LineChartLinesProps {
  scale: ChartScale;
  series: readonly LineChartSeries[];
  xOf: (index: number) => number;
  yOf: (value: number) => number;
}

export const isKnown = (value: number | null | undefined): value is number =>
  typeof value === 'number';

export const LineChartLines = ({ scale, series, xOf, yOf }: LineChartLinesProps) => {
  const pathOf = (values: LineChartSeries['values']): string =>
    values
      .map((value, index) => {
        const command = isKnown(values[index - 1]) ? 'L' : 'M';

        return isKnown(value) ? `${command}${xOf(index)} ${yOf(value)}` : '';
      })
      .join('');

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      className={lineChartSvgStyles}
    >
      {scale.ticks.map((tick) => (
        <line
          key={tick}
          x1="0"
          x2="100"
          y1={yOf(tick)}
          y2={yOf(tick)}
          stroke={tick === 0 ? 'var(--input-border)' : 'var(--border-default)'}
          vectorEffect="non-scaling-stroke"
        />
      ))}
      {series.map(({ id, color, values }) => (
        <path
          key={id}
          d={pathOf(values)}
          fill="none"
          stroke={color}
          strokeWidth="2"
          strokeLinejoin="round"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
        />
      ))}
    </svg>
  );
};
