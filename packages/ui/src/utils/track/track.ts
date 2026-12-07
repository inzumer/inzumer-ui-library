export type TrackRoutes = Readonly<Record<string, string>>;

export interface PageFromPathOptions {
  routes: TrackRoutes;
  locales?: readonly string[];
  fallback?: string;
}

const TRACK_PART = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

const PART_NAMES = ['page', 'section', 'component', 'action'] as const;

/** Whether a value can be one part of a tracking name: lowercase kebab case, letters and digits only. */
export const isTrackPart = (value: string) => TRACK_PART.test(value);

const assertTrackPart = (value: string, name: string) => {
  if (!isTrackPart(value)) {
    throw new Error(`Invalid tracking ${name}: use lowercase kebab case (a-z, 0-9 and "-")`);
  }

  return value;
};

/**
 * Joins the four parts of a tracking name, `{page}.{section}.{component}.{action}`, and throws when
 * a part is not lowercase kebab case, so a wrong name fails in tests instead of reaching GTM.
 */
export const trackName = (page: string, section: string, component: string, action: string) =>
  [page, section, component, action]
    .map((part, index) => assertTrackPart(part, PART_NAMES[index] ?? 'part'))
    .join('.');

const segmentsOf = (path: string, locales: readonly string[]) => {
  const pathname = new URL(path, 'https://track.invalid').pathname;
  const segments = pathname
    .replace(/(?:\/index)?\.html$/, '')
    .split('/')
    .filter(Boolean)
    .map((segment) => decodeURIComponent(segment).toLowerCase());

  return locales.includes(segments[0] ?? '') ? segments.slice(1) : segments;
};

const matches = (pattern: string[], segments: string[]) =>
  pattern.length === segments.length &&
  pattern.every((part, index) => part.startsWith(':') || part === segments[index]);

/**
 * The page part of a tracking name for a path, from the project's route map (`'/plans': 'plans'`,
 * `'/history/:id': 'history'`). It ignores the locale prefix, query, hash, trailing slash and
 * `.html`, so ids and query strings never reach GTM; an unknown path gives `fallback`.
 */
export const pageFromPath = (
  path: string,
  { routes, locales = [], fallback = 'unknown' }: PageFromPathOptions,
) => {
  const segments = segmentsOf(path, locales);
  const match = Object.entries(routes).find(([pattern]) =>
    matches(segmentsOf(pattern, []), segments),
  );

  return assertTrackPart(match?.[1] ?? fallback, 'page');
};

/**
 * Tracking names for one page: reads the page from the path once and returns
 * `(section, component, action) => '{page}.{section}.{component}.{action}'`.
 */
export const trackerFor = (path: string, options: PageFromPathOptions) => {
  const page = pageFromPath(path, options);

  return (section: string, component: string, action: string) =>
    trackName(page, section, component, action);
};
