import { useEffect, useState } from 'react';

export const useDelayedUnmount = (open: boolean, exitDurationMs: number) => {
  const [mounted, setMounted] = useState(open);
  const [visible, setVisible] = useState(open);

  useEffect(() => {
    if (open) {
      setMounted(true);

      let innerRafId = 0;
      const outerRafId = requestAnimationFrame(() => {
        innerRafId = requestAnimationFrame(() => setVisible(true));
      });

      return () => {
        cancelAnimationFrame(outerRafId);
        cancelAnimationFrame(innerRafId);
      };
    }

    setVisible(false);
    const timeoutId = setTimeout(() => setMounted(false), exitDurationMs);

    return () => clearTimeout(timeoutId);
  }, [open, exitDurationMs]);

  return { mounted, visible };
};
