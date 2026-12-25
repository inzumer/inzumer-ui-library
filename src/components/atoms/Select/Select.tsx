import { forwardRef, useId, type SelectHTMLAttributes } from 'react';
import { Field, fieldAria } from '@components/atoms/Field';
import {
  fieldLabelInsets,
  type FieldControlStyleProps,
} from '@components/atoms/Field/Field.styles';
import { iconStyles } from '@components/atoms/Icon/Icon.styles';
import { ExpandMoreIcon } from '@components/atoms/Icons/material/ExpandMoreIcon';
import { selectChevronStyles, selectStyles } from './Select.styles';

export type SelectProps = SelectHTMLAttributes<HTMLSelectElement> &
  FieldControlStyleProps & {
    label?: string;
    hint?: string;
    error?: string;
  };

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
            className={selectStyles({
              state: error ? 'error' : state,
              inputSize,
              rounded,
              className,
            })}
            {...props}
          >
            {children}
          </select>
          <ExpandMoreIcon className={iconStyles({ className: selectChevronStyles })} />
        </div>
      </Field>
    );
  },
);

Select.displayName = 'Select';
