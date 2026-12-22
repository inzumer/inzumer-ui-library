import { forwardRef } from 'react';
import {
  Input,
  type CalendarInputButton,
  type CalendarInputLabels,
  type CalendarInputProps,
} from '@components/atoms/Input';

export type DateInputButton = CalendarInputButton;

export type DateInputLabels = CalendarInputLabels;

export type DateInputProps = Omit<CalendarInputProps, 'type'>;

/** @deprecated Use `Input type="calendar"`, which is the same field. */
export const DateInput = forwardRef<HTMLInputElement, DateInputProps>((props, ref) => (
  <Input {...props} ref={ref} type="calendar" />
));

DateInput.displayName = 'DateInput';
