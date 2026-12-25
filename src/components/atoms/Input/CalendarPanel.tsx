import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import { calendarPanelStyles } from './CalendarInput.styles';

const PAGE_MARGIN = 16;

const shiftIntoView = ({ left, right }: DOMRect, viewport: number) =>
  Math.max(0, PAGE_MARGIN - left) - Math.max(0, right - (viewport - PAGE_MARGIN));

const prefersReducedMotion = () =>
  window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;

export interface CalendarPanelProps {
  id: string;
  label: string;
  busy: boolean;
  children: ReactNode;
}

export const CalendarPanel = ({ id, label, busy, children }: CalendarPanelProps) => {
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
    panelRef.current?.scrollIntoView?.({
      block: 'nearest',
      behavior: prefersReducedMotion() ? 'auto' : 'smooth',
    });
  }, []);

  return (
    <div
      ref={panelRef}
      id={id}
      role="dialog"
      aria-label={label}
      aria-busy={busy}
      className={calendarPanelStyles}
      style={{ marginLeft: shift }}
    >
      {children}
    </div>
  );
};
