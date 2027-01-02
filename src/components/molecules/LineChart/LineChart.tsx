import { chartScale, idAttributes } from '@utils';
import { forwardRef, useState, type HTMLAttributes, type PointerEvent } from 'react';
import { ChartLegend, type ChartShape } from '@components/atoms/ChartLegend';
import { chartMarkColor, chartMarkStyles } from '@components/atoms/ChartLegend/ChartLegend.styles';
import {
  lineChartBodyStyles,
  lineChartCategoriesStyles,
  lineChartCategoryStyles,
  lineChartCursorStyles,
  lineChartFocusStyles,
  lineChartInputStyles,
  lineChartPlotStyles,
  lineChartPointStyles,
  lineChartTicksStyles,
  lineChartTickStyles,
} from './LineChart.styles';
import { isKnown, LineChartLines, type LineChartSeries } from './LineChartLines';

export type { LineChartSeries } from './LineChartLines';

const SHAPES: readonly ChartShape[] = ['circle', 'square', 'diamond', 'ring', 'frame'];
const MAX_MARKED_CATEGORIES = 12;
const MAX_CATEGORY_LABELS = 8;
const THUMB = 16;

export type LineChartProps = HTMLAttributes<HTMLDivElement> & {
  categories: readonly string[];
  series: readonly LineChartSeries[];
  label: string;
  formatValue?: (value: number) => string;
  emptyLabel?: string;
  startAtZero?: boolean;
  inputId?: string;
  inputTrack?: string;
};

export const LineChart = forwardRef<HTMLDivElement, LineChartProps>(
  (
    {
      categories,
      series,
      label,
      formatValue = String,
      emptyLabel = '–',
      startAtZero = false,
      inputId,
      inputTrack,
      ...props
    },
    ref,
  ) => {
    const last = Math.max(0, categories.length - 1);
    const [picked, setPicked] = useState<number | null>(null);
    const selected = Math.min(picked ?? last, last);
    const count = last + 1;
    const scale = chartScale(
      series.flatMap(({ values }) => values.filter(isKnown)),
      { startAtZero },
    );
    const xOf = (index: number): number => ((index + 0.5) / count) * 100;
    const yOf = (value: number): number => 100 - scale.toPercent(value);
    const labelEvery = Math.ceil(count / MAX_CATEGORY_LABELS);
    const marksAll = count <= MAX_MARKED_CATEGORIES;
    const textOf = (value: number | null | undefined): string =>
      isKnown(value) ? formatValue(value) : emptyLabel;

    const followMouse = (event: PointerEvent<HTMLDivElement>) => {
      const { left, width } = event.currentTarget.getBoundingClientRect();
      const index = Math.floor(((event.clientX - left) / width) * count);
      const hovering = event.pointerType === 'mouse' && event.buttons === 0;

      if (hovering) {
        setPicked(Math.min(last, Math.max(0, index)));
      }
    };

    return (
      <div ref={ref} {...props}>
        <ChartLegend
          heading={categories[selected]}
          items={series.map(({ id, label: name, color, values }, index) => ({
            id,
            label: name,
            color,
            shape: SHAPES[index % SHAPES.length],
            value: textOf(values[selected]),
          }))}
        />
        <div className={lineChartBodyStyles}>
          <div aria-hidden="true" className={lineChartTicksStyles}>
            {scale.ticks.map((tick) => (
              <span key={tick} className={lineChartTickStyles}>
                {formatValue(tick)}
              </span>
            ))}
          </div>
          <div className={lineChartPlotStyles} onPointerMove={followMouse}>
            <input
              {...idAttributes(inputId, inputTrack)}
              type="range"
              aria-label={label}
              aria-valuetext={[
                categories[selected],
                ...series.map(({ label: name, values }) => `${name} ${textOf(values[selected])}`),
              ].join(', ')}
              min={0}
              max={last}
              value={selected}
              onChange={(event) => setPicked(Number(event.target.value))}
              className={lineChartInputStyles}
              style={{
                left: `calc(${50 / count}% - ${THUMB / 2}px)`,
                width: `calc(${(last / count) * 100}% + ${THUMB}px)`,
              }}
            />
            <span aria-hidden="true" className={lineChartFocusStyles} />
            <LineChartLines scale={scale} series={series} xOf={xOf} yOf={yOf} />
            <span
              aria-hidden="true"
              className={lineChartCursorStyles}
              style={{ left: `${xOf(selected)}%` }}
            />
            {series.map(({ id, color, values }, line) =>
              values.map((value, index) => {
                const shape = SHAPES[line % SHAPES.length];
                const visible = isKnown(value) && (marksAll || index === selected);

                return (
                  visible && (
                    <span
                      key={`${id}-${index}`}
                      aria-hidden="true"
                      className={chartMarkStyles({ shape, className: lineChartPointStyles })}
                      style={{
                        left: `${xOf(index)}%`,
                        top: `${yOf(value)}%`,
                        ...chartMarkColor(color, shape),
                      }}
                    />
                  )
                );
              }),
            )}
          </div>
          <div aria-hidden="true" className={lineChartCategoriesStyles}>
            {categories.map((category, index) => (
              <span
                key={category}
                className={lineChartCategoryStyles({ selected: index === selected })}
              >
                {(last - index) % labelEvery === 0 && category}
              </span>
            ))}
          </div>
        </div>
      </div>
    );
  },
);

LineChart.displayName = 'LineChart';
