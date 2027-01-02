import { cn } from '@utils';
import {
  dropdownMotionStyles,
  dropdownPanelStyles,
  dropdownScrollStyles,
} from '../Dropdown/Dropdown.styles';

export const searchDropdownFieldStyles = 'cursor-pointer truncate pr-10';

export const searchDropdownPanelStyles = cn(
  dropdownPanelStyles,
  dropdownScrollStyles,
  dropdownMotionStyles,
  'inset-x-0 scroll-mb-24 overscroll-contain',
);

export const searchDropdownEmptyStyles = 'px-3 py-3 text-(--input-text)';
