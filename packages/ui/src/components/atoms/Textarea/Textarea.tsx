import { forwardRef, useId, useState, type ChangeEvent, type TextareaHTMLAttributes } from 'react';
import { Field, fieldAria } from '@components/atoms/Field';
import { fieldLabelInsets } from '@components/atoms/Field/Field.styles';
import { textareaStyles, type TextareaStyleProps } from './Textarea.styles';

const ANNOUNCED_REMAINING = 20;

export type TextareaProps = TextareaHTMLAttributes<HTMLTextAreaElement> &
  TextareaStyleProps & {
    rounded?: boolean | null | undefined;
    label?: string;
    hint?: string;
    error?: string;
    showCount?: boolean;
  };

/** Multi-line text entry with the same label / hint / error contract as `Input`, and a counter when it has a `maxLength`. */
export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  (
    {
      className,
      state,
      inputSize,
      rounded,
      resize,
      label,
      hint,
      error,
      id: idProp,
      rows = 2,
      maxLength,
      showCount = true,
      value,
      defaultValue,
      onChange,
      ...props
    },
    ref,
  ) => {
    const generatedId = useId();
    const id = idProp ?? generatedId;
    const [typed, setTyped] = useState(defaultValue);
    const inset = rounded ? fieldLabelInsets[inputSize ?? 'md'] : undefined;
    const length = String(value ?? typed ?? '').length;
    const counter =
      showCount && maxLength !== undefined
        ? { text: `${length}/${maxLength}`, announced: maxLength - length <= ANNOUNCED_REMAINING }
        : undefined;

    const handleChange = (event: ChangeEvent<HTMLTextAreaElement>) => {
      setTyped(event.target.value);
      onChange?.(event);
    };

    return (
      <Field
        id={id}
        label={label}
        labelClassName={inset}
        errorClassName={inset}
        hint={hint}
        error={error}
        counter={counter}
        counterClassName={inset}
      >
        <textarea
          ref={ref}
          id={id}
          data-testid={idProp}
          {...fieldAria(id, { hint, error, counter })}
          className={textareaStyles({
            state: error ? 'error' : state,
            inputSize,
            resize,
            className,
          })}
          rows={rows}
          maxLength={maxLength}
          value={value}
          defaultValue={defaultValue}
          onChange={handleChange}
          {...props}
        />
      </Field>
    );
  },
);

Textarea.displayName = 'Textarea';
