import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import { calendarPanelStyles } from './DateInput.styles';

const PAGE_MARGIN = 16;

/** Pixels that keep a centered panel inside the screen; `0` when it already fits. */
const shiftIntoView = ({ left, right }: DOMRect, viewport: number) =>
  Math.max(0, PAGE_MARGIN - left) - Math.max(0, right - (viewport - PAGE_MARGIN));

/** Floating panel of `DateInput`, centered on the field and kept inside the screen. */
export const CalendarPanel = ({
  id,
  'aria-label': label,
  children,
}: {
  id: string;
  'aria-label': string;
  children: ReactNode;
}) => {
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
      id={id}
      role="dialog"
      aria-label={label}
      tabIndex={-1}
      className={calendarPanelStyles}
      style={{ marginLeft: shift }}
    >
      {children}
    </div>
  );
};
