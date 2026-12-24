import { RichText } from '@components';
import { cn } from '@utils';
import type { ReactNode } from 'react';
import {
  fieldCounterStyles,
  fieldErrorStyles,
  fieldHintStyles,
  fieldLabelAreaStyles,
  fieldLabelStyles,
  fieldMessageRowStyles,
  fieldStyles,
} from './Field.styles';

export interface FieldCounter {
  text: string;
  announced?: boolean;
}

export interface FieldProps {
  id: string;
  label?: ReactNode | undefined;
  labelId?: string | undefined;
  hint?: ReactNode | undefined;
  error?: ReactNode | undefined;
  counter?: FieldCounter | undefined;
  labelClassName?: string | undefined;
  errorClassName?: string | undefined;
  counterClassName?: string | undefined;
  className?: string | undefined;
  children: ReactNode;
}

/** ARIA props linking a control to its hint or error, and to its counter. */
export const fieldAria = (
  id: string,
  {
    hint,
    error,
    counter,
  }: { hint?: ReactNode; error?: ReactNode; counter?: FieldCounter | undefined },
) => ({
  'aria-describedby':
    [error ? `${id}-error` : hint && `${id}-hint`, counter && `${id}-counter`]
      .filter(Boolean)
      .join(' ') || undefined,
  'aria-invalid': error ? ('true' as const) : undefined,
});

export const Field = ({
  id,
  label,
  labelId,
  hint,
  error,
  counter,
  labelClassName,
  errorClassName,
  counterClassName,
  className,
  children,
}: FieldProps) => {
  const message = error ? (
    <RichText
      as="p"
      id={`${id}-error`}
      role="alert"
      variant="p4"
      className={cn(fieldErrorStyles, errorClassName)}
    >
      {error}
    </RichText>
  ) : (
    hint && (
      <RichText as="p" id={`${id}-hint`} variant="p4" className={fieldHintStyles}>
        {hint}
      </RichText>
    )
  );

  return (
    <div className={cn(fieldStyles, className)}>
      {label && (
        <label htmlFor={id} id={labelId} className={fieldLabelAreaStyles}>
          <RichText as="span" variant="p3" className={cn(fieldLabelStyles, labelClassName)}>
            {label}
          </RichText>
        </label>
      )}
      {children}
      {counter ? (
        <div className={fieldMessageRowStyles}>
          {message}
          <RichText
            as="p"
            id={`${id}-counter`}
            variant="p4"
            aria-live={counter.announced ? 'polite' : 'off'}
            className={cn(fieldCounterStyles, counterClassName)}
          >
            {counter.text}
          </RichText>
        </div>
      ) : (
        message
      )}
    </div>
  );
};
