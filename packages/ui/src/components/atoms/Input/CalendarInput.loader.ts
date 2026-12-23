import type { Calendar } from '@components/molecules/Calendar';

type CalendarComponent = typeof Calendar;

let loadedCalendar: CalendarComponent | undefined;

/** The calendar, when it was already downloaded by another field. */
export const getLoadedCalendar = (): CalendarComponent | undefined => loadedCalendar;

/** Downloads the calendar once, so the inputs of other types never carry it. */
export const loadCalendar = async (): Promise<CalendarComponent> => {
  loadedCalendar ??= (await import('@components/molecules/Calendar')).Calendar;

  return loadedCalendar;
};
