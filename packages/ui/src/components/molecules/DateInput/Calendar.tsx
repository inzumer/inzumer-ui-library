import { Button, Icon, RichText } from '@components';
import { cn } from '@utils';
import { useEffect, useLayoutEffect, useMemo, useRef, useState, type KeyboardEvent } from 'react';
import {
  addMonths,
  addYears,
  calendarFormats,
  clampDate,
  dateForKey,
  isInRange,
  monthsOfYear,
  navigableRange,
  todayIso,
  weeksOfMonth,
  yearOf,
  yearsOfRange,
  type CalendarRange,
  type CalendarView,
} from './DateInput.calendar';
import {
  calendarCellStyles,
  calendarChevronStyles,
  calendarDayCellStyles,
  calendarFooterButtonStyles,
  calendarFooterStyles,
  calendarGridStyles,
  calendarHeaderStyles,
  calendarMonthsStyles,
  calendarNavHiddenStyles,
  calendarNavStyles,
  calendarPanelStyles,
  calendarTitleStyles,
  calendarTitleTextStyles,
  calendarWeekdayStyles,
  calendarWeekdayTextStyles,
  calendarYearsStyles,
} from './DateInput.styles';

export interface CalendarLabels {
  open: string;
  previousMonth: string;
  nextMonth: string;
  previousYear: string;
  nextYear: string;
  chooseYear: string;
  today: string;
  clear: string;
}

export type CalendarButton = 'open' | 'previous' | 'next' | 'title' | 'today' | 'clear';

export interface CalendarProps {
  id: string;
  testId: string | undefined;
  value: string;
  range: CalendarRange;
  locale: string;
  weekStartsOn: number;
  startView: 'days' | 'years';
  labels: CalendarLabels;
  buttonIds: Partial<Record<CalendarButton, string>>;
  buttonTracks: Partial<Record<CalendarButton, string>>;
  rounded: boolean;
  clearable: boolean;
  onSelect: (value: string) => void;
}

const PAGE_MARGIN = 16;

/** Pixels that keep a centered panel inside the screen; `0` when it already fits. */
const shiftIntoView = ({ left, right }: DOMRect, viewport: number) =>
  Math.max(0, PAGE_MARGIN - left) - Math.max(0, right - (viewport - PAGE_MARGIN));

/** Look of a cell: the picked one wins over today, and today over the days of other months. */
const cellTone = ({
  selected,
  current,
  outside = false,
}: {
  selected: boolean;
  current: boolean;
  outside?: boolean;
}) => {
  if (selected) {
    return 'selected';
  }

  if (current) {
    return 'current';
  }

  return outside ? 'outside' : 'default';
};

const NEXT_VIEW: Record<CalendarView, CalendarView> = {
  days: 'years',
  months: 'years',
  years: 'days',
};

/** Themed calendar panel of `DateInput`: days, months and years with keyboard navigation. */
export const Calendar = ({
  id,
  testId,
  value,
  range,
  locale,
  weekStartsOn,
  startView,
  labels,
  buttonIds,
  buttonTracks,
  rounded,
  clearable,
  onSelect,
}: CalendarProps) => {
  const panelRef = useRef<HTMLDivElement>(null);
  const shouldFocus = useRef(true);
  const today = todayIso();
  const limits = navigableRange(today, range);
  const formats = useMemo(() => calendarFormats(locale), [locale]);
  const [shift, setShift] = useState(0);
  const [view, setView] = useState<CalendarView>(value ? 'days' : startView);
  const [focused, setFocused] = useState(() => clampDate(value || today, limits));

  useLayoutEffect(() => {
    if (panelRef.current) {
      setShift(
        shiftIntoView(
          panelRef.current.getBoundingClientRect(),
          document.documentElement.clientWidth,
        ),
      );
    }
  }, []);

  useEffect(() => {
    if (!shouldFocus.current) {
      return;
    }

    shouldFocus.current = false;
    const cell = panelRef.current?.querySelector<HTMLElement>('[data-calendar-cell][tabindex="0"]');
    cell?.focus({ preventScroll: true });
    cell?.scrollIntoView?.({ block: 'nearest' });
    panelRef.current?.scrollIntoView?.({ block: 'nearest' });
  }, [view, focused]);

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
        <Icon name={direction < 0 ? 'chevron-left' : 'chevron-right'} />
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
        data-testid={testId && `${testId}-option-${key}`}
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
      >
        {text}
      </button>
    );
  };

  const titles: Record<CalendarView, string> = {
    days: formats.title(focused),
    months: String(yearOf(focused)),
    years: labels.chooseYear,
  };

  const weeks = weeksOfMonth(focused, weekStartsOn);

  return (
    <div
      ref={panelRef}
      id={id}
      role="dialog"
      aria-label={labels.open}
      tabIndex={-1}
      className={calendarPanelStyles}
      style={{ marginLeft: shift }}
    >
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
          <Icon
            name="expand-more"
            className={cn(calendarChevronStyles, view === 'years' && 'rotate-180')}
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
              <tr key={week[0]}>
                {week.map((date) => (
                  <td
                    key={date}
                    role="gridcell"
                    aria-selected={date === value}
                    className={calendarDayCellStyles}
                  >
                    <button
                      type="button"
                      data-calendar-cell=""
                      data-testid={testId && `${testId}-day-${date}`}
                      tabIndex={date === focused ? 0 : -1}
                      aria-label={formats.day(date)}
                      aria-current={date === today ? 'date' : undefined}
                      disabled={!isInRange(date, range)}
                      className={calendarCellStyles({
                        kind: 'day',
                        tone: cellTone({
                          selected: date === value,
                          current: date === today,
                          outside: date.slice(0, 7) !== focused.slice(0, 7),
                        }),
                        rounded,
                        disabled: !isInRange(date, range),
                      })}
                      onClick={() => onSelect(date)}
                    >
                      {Number(date.slice(8))}
                    </button>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {view === 'months' && (
        // eslint-disable-next-line jsx-a11y/no-static-element-interactions
        <div className={calendarMonthsStyles} onKeyDown={handleGridKeyDown}>
          {monthsOfYear(focused).map((date) =>
            optionCell(date, formats.month(date).replace('.', ''), 7, () => show('days', date)),
          )}
        </div>
      )}

      {view === 'years' && (
        // eslint-disable-next-line jsx-a11y/no-static-element-interactions
        <div className={calendarYearsStyles} onKeyDown={handleGridKeyDown}>
          {yearsOfRange(focused, limits).map((date) =>
            optionCell(date, String(yearOf(date)), 4, () => show('months', date)),
          )}
        </div>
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
          onClick={() => onSelect(today)}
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
            onClick={() => onSelect('')}
          >
            {labels.clear}
          </Button>
        )}
      </div>
    </div>
  );
};
