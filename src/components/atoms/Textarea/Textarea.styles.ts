import { cn } from '@utils';
import { FIELD_STATES, fieldControlStyles } from '@components/atoms/Field/Field.styles';

const SIZES = {
  sm: 'min-h-8 text-xs',
  md: 'min-h-10 text-sm',
  lg: 'min-h-12 text-base',
};

const RESIZES = {
  vertical: 'resize-y',
  none: 'resize-none',
};

export interface TextareaStyleProps {
  state?: keyof typeof FIELD_STATES | undefined;
  inputSize?: keyof typeof SIZES | undefined;
  resize?: keyof typeof RESIZES | undefined;
  className?: string | undefined;
}

export const textareaStyles = ({
  state = 'default',
  inputSize = 'md',
  resize = 'vertical',
  className,
}: TextareaStyleProps = {}): string =>
  cn(
    fieldControlStyles,
    'max-h-80 px-3 py-2',
    'placeholder:text-(--input-placeholder)',
    FIELD_STATES[state],
    SIZES[inputSize],
    RESIZES[resize],
    className,
  );
