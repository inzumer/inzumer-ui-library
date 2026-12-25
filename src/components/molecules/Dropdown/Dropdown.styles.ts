import { cn } from '@utils';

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

export interface DropdownOptionStyleProps {
  active?: boolean | undefined;
  selected?: boolean | undefined;
}

export const dropdownOptionStyles = ({ active, selected }: DropdownOptionStyleProps): string =>
  cn(
    'flex min-h-11 cursor-pointer items-center justify-between gap-3 rounded px-3',
    active ? 'bg-(--btn-primary-bg) text-(--btn-primary-text)' : 'text-(--input-text)',
    selected && 'font-semibold',
  );

export const dropdownCheckStyles = 'size-4 shrink-0';
