export const idAttributes = (id?: string, track?: string) => ({
  ...(id && { id, 'data-testid': id }),
  ...(track && { 'data-track': track }),
});
