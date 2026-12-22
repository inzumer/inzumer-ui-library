import { cn } from '@utils';
import { focusRingStyles } from '@styles/focus';

export const calendarInputControlStyles = [
  'appearance-none pr-10 text-left tabular-nums',
  '[&::-webkit-calendar-picker-indicator]:hidden',
  '[&::-webkit-date-and-time-value]:text-left',
].join(' ');

const shapeStyles = (rounded: boolean | undefined) => (rounded ? 'rounded-full' : 'rounded-md');

/** Builds the classes of the button that opens the calendar; on touch screens it covers the field. */
export const calendarInputTriggerStyles = ({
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

export const calendarInputTriggerIconStyles = 'size-5';
