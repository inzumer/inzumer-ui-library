/** `id` plus the same value as `data-testid` and `data-track`, for tests and GTM; nothing without an id. */
export const idAttributes = (id?: string) =>
  id ? { id, 'data-testid': id, 'data-track': id } : {};
