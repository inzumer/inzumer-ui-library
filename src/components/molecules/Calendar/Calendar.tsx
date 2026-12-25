import { useMergedRef } from '@hooks';
import { cn, idAttributes } from '@utils';
import {
  forwardRef,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type HTMLAttributes,
  type KeyboardEvent,
} from 'react';
import { Button } from '@components/atoms/Button';
import { iconStyles } from '@components/atoms/Icon/Icon.styles';
import { ChevronLeftIcon, ChevronRightIcon, ExpandMoreIcon } from '@components/atoms/Icons';
import { RichText } from '@components/atoms/RichText';
import {
  addMonths,
  addYears,
  calendarFormats,
  clampDate,
  dateForKey,
  isInRange,
  isIsoDate,
  isSameMonth,
  joinsDay,
  monthsOfYear,
  navigableRange,
  paintOfDay,
  periodsOfMonth,
  todayIso,
  weeksOfMonth,
  yearOf,
  yearsOfRange,
  type CalendarView,
} from './Calendar.dates';
import {
  calendarCellStyles,
  calendarChevronStyles,
  calendarDayCellStyles,
  calendarFooterButtonStyles,
  calendarFooterStyles,
  calendarGridStyles,
  calendarHeaderStyles,
  calendarLegendDatesStyles,
  calendarLegendItemStyles,
  calendarLegendLabelStyles,
  calendarLegendStyles,
  calendarLegendSwatchStyles,
  calendarMonthsStyles,
  calendarNavHiddenStyles,
  calendarNavStyles,
  calendarPeriodDotStyles,
  calendarPeriodStyles,
  calendarTitleStyles,
  calendarTitleTextStyles,
  calendarTodayDotStyles,
  calendarWeekdayStyles,
  calendarWeekdayTextStyles,
  calendarYearsStyles,
  type CalendarPeriodVariant,
} from './Calendar.styles';

export interface CalendarLabels {
  previousMonth: string;
  nextMonth: string;
  previousYear: string;
  nextYear: string;
  chooseYear: string;
  today: string;
  clear: string;
}

export type CalendarButton = 'previous' | 'next' | 'title' | 'today' | 'clear';

const PERIOD_TONES = {
  primary: 'rgb(var(--color-primary-500))',
  info: 'rgb(var(--color-info-500))',
  success: 'rgb(var(--color-success-500))',
  warning: 'rgb(var(--color-warning-500))',
  error: 'rgb(var(--color-danger-500))',
};

export type CalendarPeriodTone = keyof typeof PERIOD_TONES;

export type { CalendarPeriodVariant };

export interface CalendarPeriod {
  from: string;
  to: string;
  label: string;
  tone?: CalendarPeriodTone | undefined;
  color?: string | undefined;
  textColor?: string | undefined;
  variant?: CalendarPeriodVariant | undefined;
}

export type CalendarProps = Omit<HTMLAttributes<HTMLDivElement>, 'onSelect' | 'children'> & {
  value?: string | undefined;
  onSelect: (value: string) => void;
  min?: string | undefined;
  max?: string | undefined;
  periods?: readonly CalendarPeriod[] | undefined;
  locale?: string | undefined;
  weekStartsOn?: 0 | 1 | 2 | 3 | 4 | 5 | 6 | undefined;
  startView?: 'days' | 'years' | undefined;
  labels?: Partial<CalendarLabels> | undefined;
  buttonIds?: Partial<Record<CalendarButton, string>> | undefined;
  buttonTracks?: Partial<Record<CalendarButton, string>> | undefined;
  cellTestId?: string | undefined;
  rounded?: boolean | undefined;
  clearable?: boolean | undefined;
  focusOnMount?: boolean | undefined;
};

const DEFAULT_LABELS: CalendarLabels = {
  previousMonth: 'Previous month',
  nextMonth: 'Next month',
  previousYear: 'Previous year',
  nextYear: 'Next year',
  chooseYear: 'Choose a year',
  today: 'Today',
  clear: 'Clear',
};

const FOCUSED_CELL = '[data-calendar-cell][tabindex="0"]';

const periodColor = ({ color, tone = 'info' }: CalendarPeriod) =>
  ({ '--calendar-period': color ?? PERIOD_TONES[tone] }) as CSSProperties;

const periodTextColor = ({ textColor = 'var(--text-primary)' }: CalendarPeriod) =>
  ({ '--calendar-period-text': textColor }) as CSSProperties;

const cellTone = ({
  selected,
  current,
  today = false,
  outside = false,
}: {
  selected: boolean;
  current?: boolean;
  today?: boolean;
  outside?: boolean;
}) => {
  if (selected) {
    return 'selected';
  }

  if (current) {
    return 'current';
  }

  if (today) {
    return 'today';
  }

  return outside ? 'outside' : 'default';
};

const CHEVRONS = { previous: ChevronLeftIcon, next: ChevronRightIcon };

const NEXT_VIEW: Record<CalendarView, CalendarView> = {
  days: 'years',
  months: 'years',
  years: 'days',
};

export const Calendar = forwardRef<HTMLDivElement, CalendarProps>(
  (
    {
      id,
      value: valueProp = '',
      onSelect,
      min,
      max,
      periods = [],
      locale = 'en',
      weekStartsOn = 1,
      startView = 'days',
      labels: labelsProp,
      buttonIds = {},
      buttonTracks = {},
      cellTestId = id,
      rounded = false,
      clearable = false,
      focusOnMount = false,
      ...props
    },
    ref,
  ) => {
    const rootRef = useRef<HTMLDivElement>(null);
    const setRootRef = useMergedRef(ref, rootRef);
    const yearsRef = useRef<HTMLDivElement>(null);
    const shouldFocus = useRef(focusOnMount);
    const opening = useRef(focusOnMount);
    const labels = { ...DEFAULT_LABELS, ...labelsProp };
    const value = isIsoDate(valueProp) ? valueProp : '';
    const range = { min: min || undefined, max: max || undefined };
    const today = todayIso();
    const limits = navigableRange(today, range);
    const formats = useMemo(() => calendarFormats(locale), [locale]);
    const [view, setView] = useState<CalendarView>(value ? 'days' : startView);
    const [focused, setFocused] = useState(() => clampDate(value || today, limits));
    const [shownValue, setShownValue] = useState(value);
    const monthPeriods = periodsOfMonth(focused, periods);
    const listedPeriods = [...monthPeriods].sort((left, right) =>
      left.from.localeCompare(right.from),
    );

    if (value !== shownValue) {
      setShownValue(value);

      if (value) {
        setView('days');
        setFocused(clampDate(value, limits));
      }
    }

    useLayoutEffect(() => {
      const cell = yearsRef.current?.querySelector<HTMLElement>(FOCUSED_CELL);

      if (yearsRef.current && cell) {
        yearsRef.current.scrollTop = cell.offsetTop - yearsRef.current.clientHeight / 2;
      }
    }, [view]);

    useEffect(() => {
      if (!shouldFocus.current) {
        return;
      }

      shouldFocus.current = false;
      const cell = rootRef.current?.querySelector<HTMLElement>(FOCUSED_CELL);
      cell?.focus({ preventScroll: true });

      if (!opening.current) {
        cell?.scrollIntoView?.({ block: 'nearest' });
      }

      opening.current = false;
    }, [view, focused]);

    const pick = (date: string) => {
      if (date) {
        setView('days');
        setFocused(date);
      }

      onSelect(date);
    };

    const show = (nextView: CalendarView, date = focused) => {
      shouldFocus.current = true;
      setView(nextView);
      setFocused(clampDate(date, limits));
    };

    const handleGridKeyDown = (event: KeyboardEvent<HTMLElement>) => {
      const target = dateForKey(view, event.key, focused, weekStartsOn);

      if (target) {
        event.preventDefault();
        show(view, target);
      }
    };

    const step = (direction: 1 | -1) =>
      view === 'months' ? addYears(focused, direction) : addMonths(focused, direction);

    const canStep = (direction: 1 | -1) => {
      const unit = view === 'months' ? 4 : 7;
      const target = step(direction).slice(0, unit);

      return target >= limits.min.slice(0, unit) && target <= limits.max.slice(0, unit);
    };

    const navButton = (direction: 1 | -1) => {
      const name = direction < 0 ? 'previous' : 'next';
      const Chevron = CHEVRONS[name];
      const stepLabels =
        view === 'months'
          ? { previous: labels.previousYear, next: labels.nextYear }
          : { previous: labels.previousMonth, next: labels.nextMonth };

      return (
        <Button
          id={buttonIds[name]}
          data-track={buttonTracks[name]}
          type="button"
          variant="ghost"
          rounded={rounded}
          aria-label={stepLabels[name]}
          disabled={!canStep(direction)}
          className={cn(calendarNavStyles, view === 'years' && calendarNavHiddenStyles)}
          onClick={() => setFocused(clampDate(step(direction), limits))}
        >
          <Chevron className={iconStyles()} />
        </Button>
      );
    };

    const optionCell = (date: string, text: string, unit: number, onPick: () => void) => {
      const key = date.slice(0, unit);
      const selected = value.slice(0, unit) === key;
      const current = today.slice(0, unit) === key;
      const disabled = key < limits.min.slice(0, unit) || key > limits.max.slice(0, unit);

      return (
        <button
          key={key}
          type="button"
          data-calendar-cell=""
          data-testid={cellTestId && `${cellTestId}-option-${key}`}
          tabIndex={focused.slice(0, unit) === key ? 0 : -1}
          aria-pressed={selected}
          aria-current={current ? 'date' : undefined}
          disabled={disabled}
          className={calendarCellStyles({
            kind: 'option',
            tone: cellTone({ selected, current }),
            rounded,
            disabled,
          })}
          onClick={onPick}
          onKeyDown={handleGridKeyDown}
        >
          {text}
        </button>
      );
    };

    const dayCell = (date: string) => {
      const inMonth = isSameMonth(date, focused);
      const dayPeriods = monthPeriods.filter(({ from, to }) => from <= date && date <= to);
      const { band, dot } = paintOfDay(date, inMonth ? monthPeriods : []);
      const painted = dot ?? band;
      const disabled = !isInRange(date, range);

      return (
        <td
          key={date}
          role="gridcell"
          aria-selected={date === value}
          className={calendarDayCellStyles}
        >
          {band && (
            <span
              aria-hidden
              data-calendar-period=""
              className={calendarPeriodStyles({
                variant: band.variant ?? 'soft',
                joinsPrevious: joinsDay(date, -1, monthPeriods, weekStartsOn),
                joinsNext: joinsDay(date, 1, monthPeriods, weekStartsOn),
                rounded,
              })}
              style={periodColor(band)}
            />
          )}
          {dot && (
            <span
              aria-hidden
              data-calendar-dot=""
              className={calendarPeriodDotStyles(rounded)}
              style={periodColor(dot)}
            />
          )}
          <button
            type="button"
            data-calendar-cell=""
            data-testid={cellTestId && `${cellTestId}-day-${date}`}
            tabIndex={date === focused ? 0 : -1}
            aria-label={[formats.day(date), ...dayPeriods.map(({ label }) => label)].join(', ')}
            aria-current={date === today ? 'date' : undefined}
            disabled={disabled}
            className={calendarCellStyles({
              kind: 'day',
              tone: cellTone({
                selected: date === value,
                today: date === today,
                outside: !inMonth,
              }),
              rounded,
              disabled,
              marked: Boolean(painted),
            })}
            style={painted && periodTextColor(painted)}
            onClick={() => {
              shouldFocus.current = !inMonth;
              pick(date);
            }}
          >
            {Number(date.slice(8))}
            {date === today && <span aria-hidden className={calendarTodayDotStyles} />}
          </button>
        </td>
      );
    };

    const titles: Record<CalendarView, string> = {
      days: formats.title(focused),
      months: String(yearOf(focused)),
      years: labels.chooseYear,
    };

    const weeks = weeksOfMonth(focused, weekStartsOn);

    return (
      <div role="group" {...props} {...idAttributes(id)} ref={setRootRef}>
        <div className={calendarHeaderStyles}>
          {navButton(-1)}
          <Button
            id={buttonIds.title}
            data-track={buttonTracks.title}
            type="button"
            variant="ghost"
            rounded={rounded}
            aria-expanded={view === 'years'}
            aria-label={view === 'years' ? undefined : `${titles[view]}, ${labels.chooseYear}`}
            className={calendarTitleStyles}
            onClick={() => show(NEXT_VIEW[view])}
          >
            <RichText as="span" variant="s3" aria-live="polite" className={calendarTitleTextStyles}>
              {titles[view]}
            </RichText>
            <ExpandMoreIcon
              className={iconStyles({
                className: cn(calendarChevronStyles, view === 'years' && 'rotate-180'),
              })}
            />
          </Button>
          {navButton(1)}
        </div>

        {view === 'days' && (
          <table
            role="grid"
            aria-label={titles.days}
            className={calendarGridStyles}
            onKeyDown={handleGridKeyDown}
          >
            <thead>
              <tr>
                {weeks[0]?.map((date) => (
                  <th
                    key={date}
                    scope="col"
                    abbr={formats.weekdayLong(date)}
                    className={calendarWeekdayStyles}
                  >
                    <RichText as="span" variant="p4" className={calendarWeekdayTextStyles}>
                      {formats.weekday(date).replace('.', '')}
                    </RichText>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {weeks.map((week) => (
                <tr key={week[0]}>{week.map(dayCell)}</tr>
              ))}
            </tbody>
          </table>
        )}

        {view === 'months' && (
          <div className={calendarMonthsStyles}>
            {monthsOfYear(focused).map((date) =>
              optionCell(date, formats.month(date).replace('.', ''), 7, () => show('days', date)),
            )}
          </div>
        )}

        {view === 'years' && (
          <div ref={yearsRef} className={calendarYearsStyles}>
            {yearsOfRange(focused, limits).map((date) =>
              optionCell(date, String(yearOf(date)), 4, () => show('months', date)),
            )}
          </div>
        )}

        {view === 'days' && monthPeriods.length > 0 && (
          <ul className={calendarLegendStyles}>
            {listedPeriods.map((period) => (
              <li
                key={`${period.from}-${period.to}-${period.label}`}
                className={calendarLegendItemStyles}
              >
                <span
                  aria-hidden
                  className={calendarLegendSwatchStyles(period.variant ?? 'soft')}
                  style={periodColor(period)}
                />
                <RichText as="span" variant="p3" className={calendarLegendLabelStyles}>
                  {period.label}
                </RichText>
                <RichText as="span" variant="p3" className={calendarLegendDatesStyles}>
                  {formats.dates(period.from, period.to)}
                </RichText>
              </li>
            ))}
          </ul>
        )}

        <div className={calendarFooterStyles}>
          <Button
            id={buttonIds.today}
            data-track={buttonTracks.today}
            type="button"
            variant="ghost"
            rounded={rounded}
            disabled={!isInRange(today, range)}
            className={calendarFooterButtonStyles}
            onClick={() => pick(today)}
          >
            {labels.today}
          </Button>
          {clearable && value && (
            <Button
              id={buttonIds.clear}
              data-track={buttonTracks.clear}
              type="button"
              variant="ghost"
              rounded={rounded}
              className={calendarFooterButtonStyles}
              onClick={() => pick('')}
            >
              {labels.clear}
            </Button>
          )}
        </div>
      </div>
    );
  },
);

Calendar.displayName = 'Calendar';
