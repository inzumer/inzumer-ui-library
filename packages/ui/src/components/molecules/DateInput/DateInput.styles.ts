import { cva } from 'class-variance-authority';
import { focusRingStyles } from '@styles/focus';
import { dropdownPanelStyles } from '../Dropdown/Dropdown.styles';

export const dateInputControlStyles = [
  'appearance-none pr-10 text-left tabular-nums',
  '[&::-webkit-calendar-picker-indicator]:hidden',
  '[&::-webkit-date-and-time-value]:text-left',
].join(' ');

export const dateInputTriggerStyles = cva(
  [
    'absolute inset-y-0 right-0 flex w-10 items-center justify-end pr-3 text-(--text-secondary)',
    'pointer-coarse:w-full disabled:cursor-not-allowed disabled:opacity-50',
    focusRingStyles,
  ],
  {
    variants: {
      rounded: {
        true: 'rounded-full',
        false: 'rounded-md',
      },
    },
    defaultVariants: {
      rounded: false,
    },
  },
);

export const dateInputTriggerIconStyles = 'size-5';

export const calendarPanelStyles = cva(
  [
    dropdownPanelStyles,
    'w-full min-w-[min(32rem,calc(100vw-3.2rem))] max-w-[36rem] p-2',
    'scroll-mb-[calc(9.6rem_+_env(safe-area-inset-bottom))]',
  ],
  {
    variants: {
      align: {
        start: 'left-0',
        end: 'right-0',
      },
    },
    defaultVariants: {
      align: 'start',
    },
  },
);

export const calendarHeaderStyles = 'flex items-center justify-between gap-1';

export const calendarTitleStyles = 'h-11 min-w-0 flex-1 gap-1 px-2';

export const calendarTitleTextStyles =
  'inline-block truncate font-semibold text-(--text-primary) first-letter:uppercase';

export const calendarChevronStyles =
  'size-5 transition-transform duration-150 ease-out motion-reduce:transition-none';

export const calendarNavStyles = 'size-11 shrink-0 p-0';

export const calendarNavHiddenStyles = 'invisible';

export const calendarGridStyles = 'w-full table-fixed border-collapse';

export const calendarWeekdayStyles = 'h-8 p-0 text-center font-normal';

export const calendarWeekdayTextStyles = 'text-(--text-secondary)';

export const calendarDayCellStyles = 'p-0 text-center';

export const calendarMonthsStyles = 'grid h-[29.6rem] grid-cols-3 content-evenly gap-2';

export const calendarYearsStyles =
  'grid h-[29.6rem] grid-cols-4 content-start gap-1 overflow-y-auto overscroll-contain p-1';

export const calendarCellStyles = cva(
  [
    'inline-flex items-center justify-center border text-sm tabular-nums',
    'transition-colors duration-150 ease-in-out motion-reduce:transition-none',
    'disabled:cursor-not-allowed disabled:opacity-40',
    focusRingStyles,
    'focus-visible:ring-offset-0',
  ],
  {
    variants: {
      kind: {
        day: 'size-11 max-w-full',
        option: 'h-11 w-full first-letter:uppercase',
      },
      rounded: {
        true: 'rounded-full',
        false: 'rounded-md',
      },
      selected: {
        true: 'border-transparent bg-(--btn-primary-bg) font-semibold text-(--btn-primary-text)',
        false:
          'border-transparent text-(--input-text) enabled:hover:bg-(--btn-ghost-bg-hover) enabled:active:bg-(--btn-ghost-bg-active)',
      },
      current: {
        true: 'font-semibold',
        false: '',
      },
      outside: {
        true: '',
        false: '',
      },
    },
    compoundVariants: [
      { selected: false, current: true, className: 'border-(--border-focus) text-(--text-link)' },
      { selected: false, current: false, outside: true, className: 'text-(--text-tertiary)' },
    ],
    defaultVariants: {
      kind: 'day',
      rounded: false,
      selected: false,
      current: false,
      outside: false,
    },
  },
);

export const calendarFooterStyles = 'flex items-center justify-between gap-2 pt-1';

export const calendarFooterButtonStyles = 'h-11 text-sm text-(--text-link)';
