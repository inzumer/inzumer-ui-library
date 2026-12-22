import { cn } from '@utils';
import { focusRingStyles } from '@styles/focus';
import { dropdownPanelStyles } from '../Dropdown/Dropdown.styles';

const shapeStyles = (rounded: boolean | undefined) => (rounded ? 'rounded-full' : 'rounded-md');

export const calendarHeaderStyles = 'flex items-center justify-between gap-1';

export const calendarTitleStyles = 'h-11 min-w-0 flex-1 gap-1 px-2';

export const calendarTitleTextStyles =
  'inline-block truncate font-semibold text-(--text-primary) first-letter:uppercase';

export const calendarChevronStyles =
  'size-5 transition-transform duration-150 ease-out motion-reduce:transition-none';

export const calendarNavStyles = 'size-11 shrink-0 p-0';

export const calendarNavHiddenStyles = 'invisible';

export const calendarGridStyles = 'w-full table-fixed border-collapse';

export const calendarWeekdayStyles = 'h-8 p-0 text-center font-normal';

export const calendarWeekdayTextStyles = 'text-(--text-secondary)';

export const calendarDayCellStyles = 'relative p-0 text-center';

export const calendarMonthsStyles = 'grid h-[29.6rem] grid-cols-3 content-evenly gap-2';

export const calendarYearsStyles =
  'relative grid h-[29.6rem] grid-cols-4 content-start gap-1 overflow-y-auto overscroll-contain p-1';

const CELL_KINDS = {
  day: 'size-11 max-w-full',
  option: 'h-11 w-full first-letter:uppercase',
};

const CELL_TONES = {
  selected: 'border-transparent bg-(--btn-primary-bg) font-semibold text-(--btn-primary-text)',
  current: 'border-(--border-focus) font-semibold text-(--text-link)',
  outside: 'border-transparent text-(--text-tertiary)',
  default: 'border-transparent text-(--input-text)',
};

const CELL_HOVER = 'hover:bg-(--btn-ghost-bg-hover) active:bg-(--btn-ghost-bg-active)';

export interface CalendarCellStyleProps {
  kind: keyof typeof CELL_KINDS;
  tone: keyof typeof CELL_TONES;
  rounded: boolean;
  disabled: boolean;
  marked?: boolean;
}

/** Builds the classes of a day, month or year of the calendar. */
export const calendarCellStyles = ({
  kind,
  tone,
  rounded,
  disabled,
  marked = false,
}: CalendarCellStyleProps): string =>
  cn(
    'relative inline-flex items-center justify-center border text-sm tabular-nums',
    'transition-colors duration-150 ease-in-out motion-reduce:transition-none',
    focusRingStyles,
    'focus-visible:ring-offset-0',
    CELL_KINDS[kind],
    CELL_TONES[tone],
    marked && tone !== 'selected' && 'text-(--text-primary)',
    shapeStyles(rounded),
    tone !== 'selected' && !disabled && CELL_HOVER,
    disabled && 'cursor-not-allowed opacity-40',
  );

export const calendarFooterStyles = 'flex items-center justify-between gap-2 pt-1';

export const calendarFooterButtonStyles = 'h-11 text-sm text-(--text-link)';

const PERIOD_FILL = 'bg-[color-mix(in_srgb,var(--calendar-period)_30%,var(--input-bg))]';

/** Builds the strip painted behind a day; only the real ends of the period are fully rounded. */
export const calendarPeriodStyles = ({
  starts,
  ends,
  rounded,
}: {
  starts: boolean;
  ends: boolean;
  rounded: boolean;
}): string =>
  cn(
    'pointer-events-none absolute inset-x-0 inset-y-0.5',
    PERIOD_FILL,
    starts && (rounded ? 'rounded-l-full' : 'rounded-l-md'),
    ends && (rounded ? 'rounded-r-full' : 'rounded-r-md'),
  );

export const calendarLegendStyles = 'flex flex-col gap-1 px-2 pt-2';

export const calendarLegendItemStyles = 'flex items-center gap-2';

export const calendarLegendSwatchStyles = cn(
  'h-4 w-6 shrink-0 rounded-full border border-(--calendar-period)',
  PERIOD_FILL,
);

export const calendarLegendLabelStyles = 'min-w-0 flex-1 text-(--text-primary)';

export const calendarLegendDatesStyles = 'shrink-0 text-(--text-primary) tabular-nums';

export const calendarPanelStyles = cn(
  dropdownPanelStyles,
  'left-1/2 w-full max-w-[36rem] min-w-[min(32rem,calc(100vw-3.2rem))] -translate-x-1/2 p-0',
  'scroll-mb-[calc(9.6rem_+_env(safe-area-inset-bottom))]',
);

export const calendarPanelBodyStyles = 'p-2 focus:outline-hidden';
