import { RichText } from '@components';
import { cn } from '@utils';
import type { ReactNode } from 'react';
import { fieldErrorStyles, fieldHintStyles, fieldLabelStyles, fieldStyles } from './Field.styles';

export interface FieldProps {
  id: string;
  label?: ReactNode | undefined;
  labelId?: string | undefined;
  hint?: ReactNode | undefined;
  error?: ReactNode | undefined;
  labelClassName?: string | undefined;
  errorClassName?: string | undefined;
  className?: string | undefined;
  children: ReactNode;
}

/** ARIA props linking a control to its hint or error. */
export const fieldAria = (
  id: string,
  { hint, error }: { hint?: ReactNode; error?: ReactNode },
) => ({
  'aria-describedby': error ? `${id}-error` : hint ? `${id}-hint` : undefined,
  'aria-invalid': error ? ('true' as const) : undefined,
});

export const Field = ({
  id,
  label,
  labelId,
  hint,
  error,
  labelClassName,
  errorClassName,
  className,
  children,
}: FieldProps) => (
  <div className={cn(fieldStyles, className)}>
    {label &&
      (labelId ? (
        <RichText
          as="span"
          id={labelId}
          variant="p3"
          className={cn(fieldLabelStyles, labelClassName)}
        >
          {label}
        </RichText>
      ) : (
        <label htmlFor={id} className="flex">
          <RichText as="span" variant="p3" className={cn(fieldLabelStyles, labelClassName)}>
            {label}
          </RichText>
        </label>
      ))}
    {children}
    {error ? (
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
    )}
  </div>
);
