import { cn } from '@utils';
import { fieldControlBase, fieldControlVariants } from '@components/atoms/Field/Field.styles';

const STATES = fieldControlVariants.variants.state;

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
  state?: keyof typeof STATES | null | undefined;
  inputSize?: keyof typeof SIZES | null | undefined;
  resize?: keyof typeof RESIZES | null | undefined;
  className?: string | undefined;
}

/** Builds the classes of a textarea from its props; `className` goes last so it always wins. */
export const textareaStyles = ({
  state,
  inputSize,
  resize,
  className,
}: TextareaStyleProps = {}): string =>
  cn(
    fieldControlBase,
    'max-h-80 px-3 py-2',
    'placeholder:text-(--input-placeholder)',
    STATES[state ?? 'default'],
    SIZES[inputSize ?? 'md'],
    RESIZES[resize ?? 'vertical'],
    className,
  );
