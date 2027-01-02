import { cn } from '@utils';
import { scrollbarStyles } from '@styles/scrollbar';

export const dropdownTriggerStyles = 'items-center text-left';

export const dropdownValueStyles = 'truncate';

export const dropdownPlaceholderStyles = 'text-(--input-placeholder)';

export const dropdownChevronStyles = 'transition-icon';

export const dropdownPanelStyles = [
  'absolute top-full layer-overlay mt-2 p-1',
  'rounded-control border border-(--input-border) bg-(--input-bg) elevation-overlay',
  'focus:outline-hidden',
].join(' ');

export const dropdownScrollStyles = cn(
  'max-h-[240px] overflow-y-auto pointer-fine:has-[li:nth-child(6)]:pr-px',
  scrollbarStyles,
);

export const dropdownListStyles = cn(dropdownPanelStyles, dropdownScrollStyles, 'right-0 left-0');

export interface DropdownOptionStyleProps {
  active?: boolean | undefined;
  selected?: boolean | undefined;
}

export const dropdownOptionStyles = ({ active, selected }: DropdownOptionStyleProps): string =>
  cn(
    'flex touch-target--height cursor-pointer items-center justify-between gap-3 rounded px-3',
    active ? 'btn-fill--primary' : 'text-(--input-text)',
    selected && 'font-semibold',
  );

export const dropdownCheckStyles = 'size-4 shrink-0';
