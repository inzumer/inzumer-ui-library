import { cn } from '@utils';
import { dropdownPanelStyles } from '@components/molecules/Dropdown/Dropdown.styles';
import { focusRingStyles } from '@styles/focus';

export const calendarInputControlStyles = [
  'appearance-none pr-11 text-left tabular-nums',
  '[&::-webkit-calendar-picker-indicator]:hidden',
  '[&::-webkit-date-and-time-value]:text-left',
].join(' ');

const shapeStyles = (rounded: boolean | undefined) => (rounded ? 'rounded-full' : 'rounded-md');

export const calendarInputTriggerStyles = ({
  rounded,
  disabled,
}: {
  rounded?: boolean | undefined;
  disabled?: boolean | undefined;
}): string =>
  cn(
    'absolute inset-y-0 right-0 flex w-11 items-center justify-end pr-3 text-(--text-secondary)',
    'after:absolute after:inset-x-0 after:-inset-y-0.5',
    'pointer-coarse:w-full',
    focusRingStyles,
    shapeStyles(rounded),
    disabled && 'cursor-not-allowed opacity-50',
  );

export const calendarInputTriggerIconStyles = 'size-5';

const PANEL_HEIGHT = 'min-h-[calc(theme(spacing.96)_+_theme(spacing.6))]';

export const calendarPanelStyles = cn(
  dropdownPanelStyles,
  PANEL_HEIGHT,
  'left-1/2 w-full max-w-[calc(theme(spacing.80)_+_theme(spacing.10))] min-w-[min(theme(spacing.80),calc(100vw-theme(spacing.8)))] -translate-x-1/2 p-0',
  'scroll-mb-[calc(theme(spacing.24)_+_env(safe-area-inset-bottom))]',
  'transition-[opacity,translate] duration-250 ease-out motion-reduce:transition-none',
  'starting:-translate-y-3 starting:opacity-0',
);

export const calendarPanelBodyStyles = 'p-2 focus:outline-hidden';

export const calendarReservedSpaceStyles = cn(
  PANEL_HEIGHT,
  'pointer-events-none invisible absolute inset-x-0 top-full mt-2',
);
