import { cva } from 'class-variance-authority';

export const dropdownTriggerStyles = 'items-center text-left';

export const dropdownValueStyles = 'truncate';

export const dropdownPlaceholderStyles = 'text-(--input-placeholder)';

export const dropdownChevronStyles = 'transition-transform duration-150 ease-out';

export const dropdownPanelStyles = [
  'absolute top-full z-50 mt-2 p-1',
  'rounded-md border border-(--input-border) bg-(--input-bg) shadow-lg',
  'focus:outline-hidden',
].join(' ');

export const dropdownListStyles = `${dropdownPanelStyles} left-0 right-0 max-h-[240px] overflow-y-auto`;

export const dropdownOptionStyles = cva(
  'flex min-h-10 cursor-pointer items-center justify-between gap-3 rounded px-3',
  {
    variants: {
      active: {
        true: 'bg-(--btn-primary-bg) text-(--btn-primary-text)',
        false: 'text-(--input-text)',
      },
      selected: {
        true: 'font-semibold',
        false: '',
      },
    },
    defaultVariants: {
      active: false,
      selected: false,
    },
  },
);

export const dropdownCheckStyles = 'size-4 shrink-0';
