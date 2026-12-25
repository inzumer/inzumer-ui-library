import { useEffect, useState } from 'react';

const mediaQueryList = (query: string): MediaQueryList | null =>
  typeof window !== 'undefined' && typeof window.matchMedia === 'function'
    ? window.matchMedia(query)
    : null;

export const useMediaQuery = (query: string): boolean => {
  const [matches, setMatches] = useState(() => mediaQueryList(query)?.matches ?? false);

  useEffect(() => {
    const list = mediaQueryList(query);
    if (!list) {
      return undefined;
    }

    const handleChange = (event: MediaQueryListEvent) => {
      setMatches(event.matches);
    };

    setMatches(list.matches);
    list.addEventListener('change', handleChange);

    return () => list.removeEventListener('change', handleChange);
  }, [query]);

  return matches;
};
