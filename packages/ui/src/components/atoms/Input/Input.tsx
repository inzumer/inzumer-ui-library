import { cn } from '@utils';
import type { VariantProps } from 'class-variance-authority';
import { forwardRef, useId, type InputHTMLAttributes } from 'react';
import { Field, fieldAria } from '@components/atoms/Field';
import { fieldLabelInsets } from '@components/atoms/Field/Field.styles';
import { CalendarInput, type CalendarInputProps } from './CalendarInput';
import { inputStyles } from './Input.styles';

export type InputProps = InputHTMLAttributes<HTMLInputElement> &
  VariantProps<typeof inputStyles> & {
    label?: string;
    hint?: string;
    error?: string;
  };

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

TextInput.displayName = 'TextInput';

const isCalendar = (props: InputProps | CalendarInputProps): props is CalendarInputProps =>
  props.type === 'calendar';

/** Text field with its label, hint and error; `type="calendar"` picks a date in a themed calendar. */
export const Input = forwardRef<HTMLInputElement, InputProps | CalendarInputProps>((props, ref) =>
  isCalendar(props) ? <CalendarInput {...props} ref={ref} /> : <TextInput {...props} ref={ref} />,
);

Input.displayName = 'Input';
