import { idAttributes } from '@utils';
import { forwardRef, useEffect, useRef, useState, type HTMLAttributes } from 'react';
import { Button } from '@components/atoms/Button';
import { chartMarkColor, chartMarkStyles } from '@components/atoms/ChartLegend/ChartLegend.styles';
import { ChevronLeftIcon, ChevronRightIcon } from '@components/atoms/Icons';
import { RichText } from '@components/atoms/RichText';
import {
  pieChartArrowStyles,
  pieChartContentStyles,
  pieChartDrawingStyles,
  pieChartHeaderStyles,
  pieChartListStyles,
  pieChartNameStyles,
  pieChartOutlineStyles,
  pieChartRowStyles,
  pieChartShareStyles,
  pieChartSliceStyles,
  pieChartValueStyles,
} from './PieChart.styles';
import { slicePath } from './slicePath';

export interface PieChartItem {
  id: string;
  label: string;
  value: number;
  color?: string;
  parts?: readonly PieChartItem[];
  buttonId?: string;
  track?: string;
}

export type PieChartProps = HTMLAttributes<HTMLDivElement> & {
  items: readonly PieChartItem[];
  label: string;
  colors: readonly [first: string, last: string];
  backLabel: string;
  formatValue?: (value: number) => string;
  formatShare?: (share: number) => string;
  path?: readonly string[];
  onPathChange?: (path: string[]) => void;
  backId?: string;
  backTrack?: string;
};

const roundedPercent = (share: number): string => `${Math.round(share * 100)}%`;

const mixOf = ([first, last]: PieChartProps['colors'], index: number, count: number): string =>
  `color-mix(in oklab, ${first}, ${last} ${Math.round((index / Math.max(1, count - 1)) * 100)}%)`;

const openItems = (items: readonly PieChartItem[], path: readonly string[]): PieChartItem[] => {
  const [id, ...rest] = path;
  const open = items.find((item) => item.id === id && item.parts);

  return open?.parts ? [open, ...openItems(open.parts, rest)] : [];
};

export const PieChart = forwardRef<HTMLDivElement, PieChartProps>(
  (
    {
      items,
      label,
      colors,
      backLabel,
      formatValue = String,
      formatShare = roundedPercent,
      path,
      onPathChange,
      backId,
      backTrack,
      ...props
    },
    ref,
  ) => {
    const [ownPath, setOwnPath] = useState<readonly string[]>([]);
    const [active, setActive] = useState<string | null>(null);
    const focusTarget = useRef<string | null>(null);
    const contentRef = useRef<HTMLDivElement>(null);
    const open = openItems(items, path ?? ownPath);
    const current = open.at(-1);
    const openPath = open.map(({ id }) => id);
    const pathKey = openPath.join('/');
    const parts = (current?.parts ?? items).filter(({ value }) => value > 0);
    const total = parts.reduce((sum, { value }) => sum + value, 0);
    const title = current?.label ?? label;

    const mixed = parts.filter(({ color }) => !color);

    const slices = parts.map((item, index) => {
      const before = parts.slice(0, index).reduce((sum, { value }) => sum + value, 0);

      return {
        ...item,
        share: item.value / total,
        start: before / total,
        fill: item.color ?? mixOf(colors, mixed.indexOf(item), mixed.length),
      };
    });

    const goTo = (next: string[], focus: string) => {
      focusTarget.current = focus;
      setActive(null);
      setOwnPath(next);
      onPathChange?.(next);
    };

    const enter = (id: string) => goTo([...openPath, id], 'back');

    useEffect(() => {
      const target = focusTarget.current;
      const buttons = contentRef.current?.querySelectorAll<HTMLButtonElement>('button[data-part]');

      [...(buttons ?? [])].find((button) => button.dataset['part'] === target)?.focus();
      focusTarget.current = null;
    }, [pathKey]);

    return (
      <div ref={ref} {...props}>
        <div ref={contentRef}>
          <div className={pieChartHeaderStyles}>
            <RichText variant="p2" aria-live="polite">
              {title} <b>{formatValue(total)}</b>
            </RichText>
            {current && (
              <Button
                id={backId}
                data-track={backTrack}
                data-part="back"
                type="button"
                variant="secondary"
                size="lg"
                rounded
                onClick={() => goTo(openPath.slice(0, -1), current.id)}
              >
                <ChevronLeftIcon aria-hidden="true" className={pieChartArrowStyles} />
                {backLabel}
              </Button>
            )}
          </div>
          <div key={pathKey} className={pieChartContentStyles}>
            <svg aria-hidden="true" viewBox="0 0 100 100" className={pieChartDrawingStyles}>
              {slices.map(({ id, start, share, fill, parts: inner }) => (
                <path
                  key={id}
                  aria-hidden="true"
                  d={slicePath(start, share)}
                  fill={fill}
                  vectorEffect="non-scaling-stroke"
                  className={pieChartSliceStyles({
                    faded: active !== null && active !== id,
                    clickable: Boolean(inner),
                  })}
                  onPointerEnter={() => setActive(id)}
                  onPointerLeave={() => setActive(null)}
                  onClick={inner && (() => enter(id))}
                />
              ))}
              <circle
                cx="50"
                cy="50"
                r="50"
                vectorEffect="non-scaling-stroke"
                className={pieChartOutlineStyles}
              />
            </svg>
            <ul aria-label={title} className={pieChartListStyles}>
              {slices.map(
                ({ id, label: name, value, share, fill, parts: inner, buttonId, track }) => {
                  const row = (
                    <>
                      <span
                        aria-hidden="true"
                        className={chartMarkStyles({ className: 'size-4' })}
                        style={chartMarkColor(fill)}
                      />
                      <span className={pieChartNameStyles}>
                        {name} <span className={pieChartValueStyles}>{formatValue(value)}</span>
                      </span>
                      <span className={pieChartShareStyles}>{formatShare(share)}</span>
                      <span aria-hidden="true" className={pieChartArrowStyles}>
                        {inner && <ChevronRightIcon />}
                      </span>
                    </>
                  );

                  return (
                    <li
                      key={id}
                      onPointerEnter={() => setActive(id)}
                      onPointerLeave={() => setActive(null)}
                    >
                      {inner ? (
                        <button
                          {...idAttributes(buttonId, track)}
                          type="button"
                          data-part={id}
                          className={pieChartRowStyles({ clickable: true, active: active === id })}
                          onClick={() => enter(id)}
                        >
                          {row}
                        </button>
                      ) : (
                        <div className={pieChartRowStyles({ active: active === id })}>{row}</div>
                      )}
                    </li>
                  );
                },
              )}
            </ul>
          </div>
        </div>
      </div>
    );
  },
);

PieChart.displayName = 'PieChart';
