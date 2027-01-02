import { cn } from '@utils';
import { scrollbarStyles } from '@styles/scrollbar';

const shapeStyles = (rounded: boolean | undefined) =>
  rounded ? 'rounded-full' : 'rounded-control';

export const calendarHeaderStyles = 'flex items-center justify-between gap-1';

export const calendarTitleStyles = 'touch-target--height min-w-0 flex-1 gap-1 px-2';

export const calendarTitleTextStyles =
  'inline-block truncate font-semibold text-(--text-primary) first-letter:uppercase';

export const calendarChevronStyles = 'size-5 transition-icon';

export const calendarNavStyles = 'touch-target shrink-0 p-0';

export const calendarNavHiddenStyles = 'invisible';

export const calendarGridStyles = 'w-full table-fixed border-collapse';

export const calendarWeekdayStyles = 'h-8 p-0 text-center font-normal';

export const calendarWeekdayTextStyles = 'text-(--text-secondary)';

export const calendarDayCellStyles = 'relative p-0 text-center';

export const calendarMonthsStyles =
  'grid h-[calc(theme(spacing.72)_+_theme(spacing.2))] grid-cols-3 content-evenly gap-2';

export const calendarYearsStyles = cn(
  'relative grid h-[calc(theme(spacing.72)_+_theme(spacing.2))] grid-cols-4 content-start gap-1 overflow-y-auto overscroll-contain p-1',
  scrollbarStyles,
);

const CELL_KINDS = {
  day: 'touch-target max-w-full',
  option: 'touch-target--height w-full first-letter:uppercase',
};

const CELL_TONES = {
  selected: 'border-transparent btn-fill--primary font-semibold',
  current: 'border-(--border-focus) font-semibold text-(--text-link)',
  today: 'border-transparent font-semibold text-(--text-link)',
  outside: 'border-transparent text-(--text-tertiary)',
  default: 'border-transparent text-(--input-text)',
};

const MARKED = {
  picked:
    'border-2 border-(--btn-primary-bg) font-semibold text-(--calendar-period-text) ring-2 ring-(--input-bg) ring-inset',
  plain: 'border-transparent font-semibold text-(--calendar-period-text) hover:border-current',
};

const CELL_HOVER = 'hover:bg-(--btn-ghost-bg-hover) active:bg-(--btn-ghost-bg-active)';

export interface CalendarCellStyleProps {
  kind: keyof typeof CELL_KINDS;
  tone: keyof typeof CELL_TONES;
  rounded: boolean;
  disabled: boolean;
  marked?: boolean;
}

export const calendarCellStyles = ({
  kind,
  tone,
  rounded,
  disabled,
  marked = false,
}: CalendarCellStyleProps): string =>
  cn(
    'relative inline-center border text-sm tabular-nums',
    'transition-control focus-ring',
    'focus-visible:ring-offset-0',
    CELL_KINDS[kind],
    marked ? MARKED[tone === 'selected' ? 'picked' : 'plain'] : CELL_TONES[tone],
    shapeStyles(rounded),
    tone !== 'selected' && !marked && !disabled && CELL_HOVER,
    disabled && 'cursor-not-allowed opacity-40',
  );

export const calendarFooterStyles = 'flex items-center justify-between gap-2 pt-1';

export const calendarFooterButtonStyles = 'touch-target--height text-sm text-(--text-link)';

export const calendarTodayDotStyles =
  'pointer-events-none absolute bottom-1 left-1/2 size-1.5 -translate-x-1/2 rounded-full bg-current';

const PERIOD_FILLS = {
  soft: 'bg-[color-mix(in_srgb,var(--calendar-period)_30%,var(--input-bg))]',
  solid: 'bg-(--calendar-period)',
  dashed:
    'border-dashed border-(--calendar-period) bg-[color-mix(in_srgb,var(--calendar-period)_14%,var(--input-bg))]',
  dot: 'bg-(--calendar-period)',
};

export type CalendarPeriodVariant = keyof typeof PERIOD_FILLS;

const BAND_ENDS = {
  left: 'left-[max(0px,calc(50%-22px))]',
  right: 'right-[max(0px,calc(50%-22px))]',
};

export interface CalendarPeriodStyleProps {
  variant: CalendarPeriodVariant;
  joinsPrevious: boolean;
  joinsNext: boolean;
  rounded: boolean;
}

export const calendarPeriodStyles = ({
  variant,
  joinsPrevious,
  joinsNext,
  rounded,
}: CalendarPeriodStyleProps): string =>
  cn(
    'pointer-events-none absolute inset-y-1',
    PERIOD_FILLS[variant],
    variant === 'dashed' && 'border-y',
    variant === 'dashed' && !joinsPrevious && 'border-l',
    variant === 'dashed' && !joinsNext && 'border-r',
    joinsPrevious ? 'left-0' : BAND_ENDS.left,
    joinsNext ? 'right-0' : BAND_ENDS.right,
    !joinsPrevious && (rounded ? 'rounded-l-full' : 'rounded-l-md'),
    !joinsNext && (rounded ? 'rounded-r-full' : 'rounded-r-md'),
  );

export const calendarPeriodDotStyles = (rounded: boolean): string =>
  cn(
    'pointer-events-none absolute top-1/2 left-1/2 size-9 -translate-x-1/2 -translate-y-1/2',
    PERIOD_FILLS.dot,
    shapeStyles(rounded),
  );

export const calendarLegendStyles = 'flex flex-col gap-2 px-2 pt-3';

export const calendarLegendItemStyles = 'flex items-center gap-2';

export const calendarLegendSwatchStyles = (variant: CalendarPeriodVariant): string =>
  cn(
    'h-4 shrink-0 rounded-full border',
    variant === 'dot' ? 'mx-1.5 w-4' : 'w-7',
    variant === 'dashed' ? 'border-dashed' : 'border-solid',
    'border-(--calendar-period)',
    PERIOD_FILLS[variant],
  );

export const calendarLegendLabelStyles = 'min-w-0 flex-1 text-(--text-primary)';

export const calendarLegendDatesStyles = 'shrink-0 text-(--text-primary) tabular-nums';
