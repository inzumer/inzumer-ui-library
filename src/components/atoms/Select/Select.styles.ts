import { cn } from '@utils';
import {
  FIELD_SIZES,
  FIELD_STATES,
  fieldControlStyles,
  type FieldControlStyleProps,
} from '@components/atoms/Field/Field.styles';

export const selectStyles = ({
  state = 'default',
  inputSize = 'md',
  rounded,
  className,
}: FieldControlStyleProps = {}): string =>
  cn(
    fieldControlStyles,
    'appearance-none bg-no-repeat pr-10',
    FIELD_STATES[state],
    FIELD_SIZES[inputSize],
    rounded && 'rounded-full',
    className,
  );

export const selectChevronStyles =
  'pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-(--text-secondary)';
