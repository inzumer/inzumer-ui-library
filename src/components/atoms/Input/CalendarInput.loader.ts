import type { Calendar } from '@components/molecules/Calendar';

type CalendarComponent = typeof Calendar;

let loadedCalendar: CalendarComponent | undefined;

export const getLoadedCalendar = (): CalendarComponent | undefined => loadedCalendar;

export const loadCalendar = async (): Promise<CalendarComponent> => {
  loadedCalendar ??= (await import('@components/molecules/Calendar')).Calendar;

  return loadedCalendar;
};
