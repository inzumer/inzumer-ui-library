import type { CalendarPanel } from '@components/molecules/Calendar/CalendarPanel';

type Panel = typeof CalendarPanel;

let loadedPanel: Panel | undefined;

/** The calendar, when it was already downloaded by another field. */
export const getLoadedPanel = (): Panel | undefined => loadedPanel;

/** Downloads the calendar once, so the inputs of other types never carry it. */
export const loadPanel = async (): Promise<Panel> => {
  loadedPanel ??= (await import('@components/molecules/Calendar/CalendarPanel')).CalendarPanel;

  return loadedPanel;
};
