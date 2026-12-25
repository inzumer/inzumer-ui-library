import { forwardRef, useId } from 'react';
import { Field, fieldAria } from '@components/atoms/Field';
import { fieldLabelInsets } from '@components/atoms/Field/Field.styles';
import { CalendarInput, type CalendarInputProps } from './CalendarInput';
import { inputStyles } from './Input.styles';
import type { InputProps } from './Input.types';

export type { InputProps };

const TextInput = forwardRef<HTMLInputElement, InputProps>(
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
          className={inputStyles({ state: error ? 'error' : state, inputSize, rounded, className })}
          {...props}
        />
      </Field>
    );
  },
);

TextInput.displayName = 'TextInput';

const isCalendar = (props: InputProps | CalendarInputProps): props is CalendarInputProps =>
  props.type === 'calendar';

export const Input = forwardRef<HTMLInputElement, InputProps | CalendarInputProps>((props, ref) =>
  isCalendar(props) ? <CalendarInput {...props} ref={ref} /> : <TextInput {...props} ref={ref} />,
);

Input.displayName = 'Input';
