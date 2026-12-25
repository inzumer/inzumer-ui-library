import { useEffect } from 'react';

export const useScrollLock = (active: boolean): void => {
  useEffect(() => {
    if (!active) {
      return;
    }

    const { style } = document.body;
    const previous = style.overflow;
    style.overflow = 'hidden';

    return () => {
      style.overflow = previous;
    };
  }, [active]);
};
