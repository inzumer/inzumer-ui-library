import { cn } from '@utils';
import {
  FIELD_SIZES,
  FIELD_STATES,
  fieldControlStyles,
  type FieldControlStyleProps,
} from '@components/atoms/Field/Field.styles';

export const inputStyles = ({
  state = 'default',
  inputSize = 'md',
  rounded,
  className,
}: FieldControlStyleProps = {}): string =>
  cn(
    fieldControlStyles,
    'py-2 placeholder:text-(--input-placeholder)',
    'file:border-0 file:bg-transparent file:text-sm file:font-medium',
    FIELD_STATES[state],
    FIELD_SIZES[inputSize],
    rounded && 'rounded-full',
    className,
  );
