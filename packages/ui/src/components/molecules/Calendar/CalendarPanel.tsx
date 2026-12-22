import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Calendar, type CalendarProps } from './Calendar';
import { calendarPanelBodyStyles, calendarPanelStyles } from './Calendar.styles';

const PAGE_MARGIN = 16;

/** Pixels that keep a centered panel inside the screen; `0` when it already fits. */
const shiftIntoView = ({ left, right }: DOMRect, viewport: number) =>
  Math.max(0, PAGE_MARGIN - left) - Math.max(0, right - (viewport - PAGE_MARGIN));

export type CalendarPanelProps = CalendarProps & {
  panelId: string;
  panelLabel: string;
};

/** Floating calendar of `Input type="calendar"`, centered on the field and kept inside the screen. */
export const CalendarPanel = ({ panelId, panelLabel, ...props }: CalendarPanelProps) => {
  const panelRef = useRef<HTMLDivElement>(null);
  const [shift, setShift] = useState(0);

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
    panelRef.current?.scrollIntoView?.({ block: 'nearest' });
  }, []);

  return (
    <div
      ref={panelRef}
      id={panelId}
      role="dialog"
      aria-label={panelLabel}
      className={calendarPanelStyles}
      style={{ marginLeft: shift }}
    >
      <Calendar {...props} focusOnMount tabIndex={-1} className={calendarPanelBodyStyles} />
    </div>
  );
};
