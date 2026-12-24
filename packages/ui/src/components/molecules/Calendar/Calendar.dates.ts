export type CalendarView = 'days' | 'months' | 'years';

export interface CalendarRange {
  min?: string | undefined;
  max?: string | undefined;
}

export const MONTHS_PER_ROW = 3;
export const YEARS_PER_ROW = 4;

const DAYS_PER_WEEK = 7;
const VISIBLE_WEEKS = 6;
const MONTHS_PER_YEAR = 12;
const YEARS_BACK = 120;
const YEARS_AHEAD = 20;
const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;

const pad = (value: number, length = 2) => String(value).padStart(length, '0');

const toDate = (iso: string) => new Date(`${iso}T00:00:00Z`);

const toIso = (date: Date) => date.toISOString().slice(0, 10);

export const yearOf = (iso: string) => Number(iso.slice(0, 4));

export const monthOf = (iso: string) => Number(iso.slice(5, 7)) - 1;

/** Whether a text is a real `YYYY-MM-DD` date. */
export const isIsoDate = (value: string) =>
  ISO_DATE.test(value) && !Number.isNaN(toDate(value).getTime()) && toIso(toDate(value)) === value;

/** The current date of the device, not of UTC. */
export const todayIso = (now = new Date()) =>
  `${pad(now.getFullYear(), 4)}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;

export const addDays = (iso: string, days: number) => {
  const date = toDate(iso);
  date.setUTCDate(date.getUTCDate() + days);

  return toIso(date);
};

/** Moves by months and keeps the day, or uses the last day of a shorter month. */
export const addMonths = (iso: string, months: number) => {
  const index = yearOf(iso) * MONTHS_PER_YEAR + monthOf(iso) + months;
  const year = Math.floor(index / MONTHS_PER_YEAR);
  const month = index - year * MONTHS_PER_YEAR;
  const lastDay = new Date(Date.UTC(year, month + 1, 0)).getUTCDate();

  return `${pad(year, 4)}-${pad(month + 1)}-${pad(Math.min(Number(iso.slice(8)), lastDay))}`;
};

export const addYears = (iso: string, years: number) => addMonths(iso, years * MONTHS_PER_YEAR);

/** Closest date inside the range. */
export const clampDate = (iso: string, { min, max }: CalendarRange) => {
  if (min && iso < min) {
    return min;
  }

  return max && iso > max ? max : iso;
};

export const isInRange = (iso: string, range: CalendarRange) => clampDate(iso, range) === iso;

const weekdayOffset = (iso: string, weekStartsOn: number) =>
  (toDate(iso).getUTCDay() - weekStartsOn + DAYS_PER_WEEK) % DAYS_PER_WEEK;

export const startOfWeek = (iso: string, weekStartsOn: number) =>
  addDays(iso, -weekdayOffset(iso, weekStartsOn));

/** Six full weeks around a month, so the calendar keeps its height. */
export const weeksOfMonth = (iso: string, weekStartsOn: number) => {
  const first = startOfWeek(`${iso.slice(0, 7)}-01`, weekStartsOn);

  return Array.from({ length: VISIBLE_WEEKS }, (_, week) =>
    Array.from({ length: DAYS_PER_WEEK }, (_, day) => addDays(first, week * DAYS_PER_WEEK + day)),
  );
};

/** The twelve months of a year, each on the closest day to the given date. */
export const monthsOfYear = (iso: string) =>
  Array.from({ length: MONTHS_PER_YEAR }, (_, month) => addMonths(iso, month - monthOf(iso)));

/** Range the calendar moves in: the given limits, or a wide one around today. */
export const navigableRange = (today: string, { min, max }: CalendarRange) => ({
  min: min ?? `${pad(yearOf(max && max < today ? max : today) - YEARS_BACK, 4)}-01-01`,
  max: max ?? `${pad(yearOf(min && min > today ? min : today) + YEARS_AHEAD, 4)}-12-31`,
});

/** Whether two dates are in the same month. */
export const isSameMonth = (first: string, second: string) =>
  first.slice(0, 7) === second.slice(0, 7);

/** The periods with at least one day in the month of the given date. */
export const periodsOfMonth = <Period extends { from: string; to: string }>(
  iso: string,
  periods: readonly Period[],
) =>
  periods.filter(
    ({ from, to }) =>
      from <= to && from.slice(0, 7) <= iso.slice(0, 7) && to.slice(0, 7) >= iso.slice(0, 7),
  );

type PaintedPeriod = { from: string; to: string; variant?: string | undefined };

const isDot = ({ variant }: PaintedPeriod) => variant === 'dot';

const periodsOfDay = <Period extends PaintedPeriod>(iso: string, periods: readonly Period[]) =>
  periods.filter(({ from, to }) => from <= iso && iso <= to);

/** The strip of a day and the dot over it: the last period of the list wins, and a dot keeps the strip below. */
export const paintOfDay = <Period extends PaintedPeriod>(
  iso: string,
  periods: readonly Period[],
) => {
  const dayPeriods = periodsOfDay(iso, periods);
  const last = dayPeriods.at(-1);
  const band = dayPeriods.filter((period) => !isDot(period)).at(-1);

  return { band, dot: last && isDot(last) ? last : undefined };
};

/** Whether the strip of a day continues on a day next to it, in the same week and month. */
export const joinsDay = <Period extends PaintedPeriod>(
  iso: string,
  step: 1 | -1,
  periods: readonly Period[],
  weekStartsOn: number,
) => {
  const next = addDays(iso, step);
  const sameRow =
    isSameMonth(iso, next) && startOfWeek(iso, weekStartsOn) === startOfWeek(next, weekStartsOn);
  const { band } = paintOfDay(iso, periods);

  return sameRow && band !== undefined && paintOfDay(next, periods).band === band;
};

/** Every year of the range, on the closest day to the given date. */
export const yearsOfRange = (iso: string, { min, max }: { min: string; max: string }) =>
  Array.from({ length: Math.max(0, yearOf(max) - yearOf(min) + 1) }, (_, index) =>
    addYears(iso, yearOf(min) + index - yearOf(iso)),
  );

const DAY_KEYS: Record<string, (iso: string, weekStartsOn: number) => string> = {
  ArrowLeft: (iso) => addDays(iso, -1),
  ArrowRight: (iso) => addDays(iso, 1),
  ArrowUp: (iso) => addDays(iso, -DAYS_PER_WEEK),
  ArrowDown: (iso) => addDays(iso, DAYS_PER_WEEK),
  Home: startOfWeek,
  End: (iso, weekStartsOn) => addDays(startOfWeek(iso, weekStartsOn), DAYS_PER_WEEK - 1),
  PageUp: (iso) => addMonths(iso, -1),
  PageDown: (iso) => addMonths(iso, 1),
};

const MONTH_KEYS: typeof DAY_KEYS = {
  ArrowLeft: (iso) => addMonths(iso, -1),
  ArrowRight: (iso) => addMonths(iso, 1),
  ArrowUp: (iso) => addMonths(iso, -MONTHS_PER_ROW),
  ArrowDown: (iso) => addMonths(iso, MONTHS_PER_ROW),
  PageUp: (iso) => addYears(iso, -1),
  PageDown: (iso) => addYears(iso, 1),
};

const YEAR_KEYS: typeof DAY_KEYS = {
  ArrowLeft: (iso) => addYears(iso, -1),
  ArrowRight: (iso) => addYears(iso, 1),
  ArrowUp: (iso) => addYears(iso, -YEARS_PER_ROW),
  ArrowDown: (iso) => addYears(iso, YEARS_PER_ROW),
  PageUp: (iso) => addYears(iso, -10),
  PageDown: (iso) => addYears(iso, 10),
};

const VIEW_KEYS: Record<CalendarView, typeof DAY_KEYS> = {
  days: DAY_KEYS,
  months: MONTH_KEYS,
  years: YEAR_KEYS,
};

/** Date a key moves to in each view, or `null` when the key does nothing. */
export const dateForKey = (view: CalendarView, key: string, iso: string, weekStartsOn: number) =>
  VIEW_KEYS[view][key]?.(iso, weekStartsOn) ?? null;

/** Calendar texts in the given language. */
export const calendarFormats = (locale: string) => {
  const formatter = (options: Intl.DateTimeFormatOptions) => {
    const format = new Intl.DateTimeFormat(locale, { ...options, timeZone: 'UTC' });

    return (iso: string) => format.format(toDate(iso));
  };

  const dayAndMonth = formatter({ day: 'numeric', month: 'short' });
  const fullDate = new Intl.DateTimeFormat(locale, {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  });
  const shortDate = new Intl.DateTimeFormat(locale, {
    day: 'numeric',
    month: 'short',
    timeZone: 'UTC',
  });

  const dates = (from: string, to: string) => {
    if (addYears(from, 1) <= to) {
      return fullDate.formatRange(toDate(from), toDate(to));
    }

    return yearOf(from) === yearOf(to)
      ? shortDate.formatRange(toDate(from), toDate(to))
      : `${dayAndMonth(from)} – ${dayAndMonth(to)}`;
  };

  return {
    dates,
    day: formatter({ dateStyle: 'full' }),
    title: formatter({ month: 'long', year: 'numeric' }),
    month: formatter({ month: 'short' }),
    weekday: formatter({ weekday: 'short' }),
    weekdayLong: formatter({ weekday: 'long' }),
  };
};
