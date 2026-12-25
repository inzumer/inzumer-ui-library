export const accordionStyles = 'group';

export const accordionSummaryStyles = [
  'flex min-h-11 cursor-pointer list-none items-center justify-between gap-3 rounded-item px-3',
  'font-semibold text-(--text-primary) transition-control hover:bg-(--surface-secondary)',
  'focus-ring',
  '[&::-webkit-details-marker]:hidden',
].join(' ');

export const accordionChevronStyles =
  'size-4 shrink-0 text-(--text-secondary) transition-transform duration-150 group-open:rotate-180';

export const accordionContentStyles = 'mt-1 px-3';
