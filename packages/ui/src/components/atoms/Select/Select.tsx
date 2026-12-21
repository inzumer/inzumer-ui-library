import { cn } from '@utils';
import type { VariantProps } from 'class-variance-authority';
import { forwardRef, useId, type SelectHTMLAttributes } from 'react';
import { Field, fieldAria } from '@components/atoms/Field';
import { fieldLabelInsets } from '@components/atoms/Field/Field.styles';
import { Icon } from '@components/atoms/Icon';
import { selectChevronStyles, selectStyles } from './Select.styles';

export type SelectProps = SelectHTMLAttributes<HTMLSelectElement> &
  VariantProps<typeof selectStyles> & {
    label?: string;
    hint?: string;
    error?: string;
  };

/** Native `<select>` with the `Field` contract: platform picker, typeahead and screen readers. */
export const Select = forwardRef<HTMLSelectElement, SelectProps>(
  (
    { className, state, inputSize, rounded, label, hint, error, id: idProp, children, ...props },
    ref,
  ) => {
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
        <div className="relative">
          <select
            ref={ref}
            id={id}
            data-testid={idProp}
            {...fieldAria(id, { hint, error })}
            className={cn(
              selectStyles({ state: error ? 'error' : state, inputSize, rounded }),
              className,
            )}
            {...props}
          >
            {children}
          </select>
          <Icon name="expand-more" className={selectChevronStyles} />
        </div>
      </Field>
    );
  },
);

Select.displayName = 'Select';
