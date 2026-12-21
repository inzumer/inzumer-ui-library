import { cn } from '@utils';
import type { VariantProps } from 'class-variance-authority';
import { forwardRef, useId, type InputHTMLAttributes } from 'react';
import { Field, fieldAria } from '@components/atoms/Field';
import { fieldLabelInsets } from '@components/atoms/Field/Field.styles';
import { inputStyles } from './Input.styles';

export type InputProps = InputHTMLAttributes<HTMLInputElement> &
  VariantProps<typeof inputStyles> & {
    label?: string;
    hint?: string;
    error?: string;
  };

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, state, inputSize, rounded, label, hint, error, id: idProp, ...props }, ref) => {
    const generatedId = useId();
    const id = idProp ?? generatedId;

    return (
      <Field
        id={id}
        label={label}
        labelClassName={rounded ? fieldLabelInsets[inputSize ?? 'md'] : undefined}
        errorClassName={rounded ? fieldLabelInsets[inputSize ?? 'md'] : undefined}
        hint={hint}
        error={error}
      >
        <input
          ref={ref}
          id={id}
          data-testid={idProp}
          {...fieldAria(id, { hint, error })}
          className={cn(
            inputStyles({ state: error ? 'error' : state, inputSize, rounded }),
            className,
          )}
          {...props}
        />
      </Field>
    );
  },
);

Input.displayName = 'Input';
