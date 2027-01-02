import { cn } from '@utils';
import { scrollbarStyles } from '@styles/scrollbar';
import { dropdownPanelStyles } from '../Dropdown/Dropdown.styles';

export const searchDropdownFieldStyles = 'cursor-pointer truncate pr-10';

export const searchDropdownPanelStyles = cn(
  dropdownPanelStyles,
  'inset-x-0 max-h-[240px] scroll-mb-24 overflow-y-auto overscroll-contain',
  scrollbarStyles,
);

export const searchDropdownEmptyStyles = 'px-3 py-3 text-(--input-text)';
