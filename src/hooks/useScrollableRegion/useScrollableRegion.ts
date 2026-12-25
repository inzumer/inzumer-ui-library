import { useEffect, useState } from 'react';

export const useScrollableRegion = () => {
  const [element, setElement] = useState<HTMLElement | null>(null);
  const [scrollable, setScrollable] = useState(false);

  useEffect(() => {
    if (!element || typeof ResizeObserver === 'undefined') {
      return;
    }

    const observer = new ResizeObserver(() =>
      setScrollable(element.scrollHeight > element.clientHeight),
    );

    [element, ...element.children].forEach((target) => observer.observe(target));

    return () => observer.disconnect();
  }, [element]);

  return { ref: setElement, tabIndex: scrollable ? 0 : undefined };
};
