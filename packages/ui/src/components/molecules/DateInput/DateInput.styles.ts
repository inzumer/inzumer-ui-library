import { cn } from '@utils';
import { focusRingStyles } from '@styles/focus';
import { dropdownPanelStyles } from '../Dropdown/Dropdown.styles';

export const dateInputControlStyles = [
  'appearance-none pr-10 text-left tabular-nums',
  '[&::-webkit-calendar-picker-indicator]:hidden',
  '[&::-webkit-date-and-time-value]:text-left',
].join(' ');

const shapeStyles = (rounded: boolean | undefined) => (rounded ? 'rounded-full' : 'rounded-md');

/** Builds the classes of the button that opens the calendar; on touch screens it covers the field. */
export const dateInputTriggerStyles = ({
  rounded,
  disabled,
}: {
  rounded?: boolean | undefined;
  disabled?: boolean | undefined;
}): string =>
  cn(
    'absolute inset-y-0 right-0 flex w-10 items-center justify-end pr-3 text-(--text-secondary)',
    'pointer-coarse:w-full',
    focusRingStyles,
    shapeStyles(rounded),
    disabled && 'cursor-not-allowed opacity-50',
  );

export const dateInputTriggerIconStyles = 'size-5';

export const calendarPanelStyles = cn(
  dropdownPanelStyles,
  'left-1/2 w-full max-w-[36rem] min-w-[min(32rem,calc(100vw-3.2rem))] -translate-x-1/2 p-0',
  'scroll-mb-[calc(9.6rem_+_env(safe-area-inset-bottom))]',
);

export const dateInputCalendarStyles = 'p-2 focus:outline-hidden';
