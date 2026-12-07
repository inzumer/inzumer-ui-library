/** `id` with the same `data-testid` for tests, plus `data-track` for GTM; each only when given. */
export const idAttributes = (id?: string, track?: string) => ({
  ...(id && { id, 'data-testid': id }),
  ...(track && { 'data-track': track }),
});

/** Joins the parts of a tracking name: `trackName('home', 'hero', 'button', 'descarga-android')`. */
export const trackName = (page: string, section: string, component: string, action: string) =>
  [page, section, component, action].join('.');
