import type { InputHTMLAttributes } from 'react';
import type { FieldControlStyleProps } from '@components/atoms/Field/Field.styles';

export type InputProps = InputHTMLAttributes<HTMLInputElement> &
  FieldControlStyleProps & {
    label?: string;
    hint?: string;
    error?: string;
  };
