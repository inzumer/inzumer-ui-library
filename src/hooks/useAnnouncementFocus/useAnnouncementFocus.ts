import { useEffect, type RefObject } from 'react';

const TYPING = 'input, textarea, select, [contenteditable="true"]';

export const useAnnouncementFocus = (
  active: boolean,
  elementRef: RefObject<HTMLElement | null>,
): void => {
  useEffect(() => {
    const element = elementRef.current;
    const opener = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const typing = Boolean(opener?.matches(TYPING));
    const alreadyInside = Boolean(element?.contains(opener));

    if (!active || !element || typing || alreadyInside) {
      return;
    }

    element.focus({ preventScroll: true });

    return () => {
      const focused = document.activeElement;

      if (element.contains(focused) || focused === document.body) {
        opener?.focus({ preventScroll: true });
      }
    };
  }, [active, elementRef]);
};
