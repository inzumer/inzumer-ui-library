import { useMergedRef } from '@hooks';
import { idAttributes } from '@utils';
import { forwardRef, useId, useRef, type ChangeEvent } from 'react';
import { Button } from '@components/atoms/Button';
import { Field, fieldAria } from '@components/atoms/Field';
import { RichText } from '@components/atoms/RichText';
import { PAD } from './SignatureInput.canvas';
import {
  signatureActionsStyles,
  signatureCanvasStyles,
  signatureLineStyles,
  signaturePadStyles,
  signaturePlaceholderStyles,
} from './SignatureInput.styles';
import { useSignaturePad } from './useSignaturePad';

const ACCEPTED_IMAGES = 'image/png,image/jpeg,image/webp';

export interface SignatureInputLabels {
  empty: string;
  signed: string;
  upload: string;
  clear: string;
  unreadable: string;
}

type SignatureButton = 'upload' | 'clear';

export interface SignatureInputProps {
  label: string;
  labels: SignatureInputLabels;
  value: string | null;
  onChange: (value: string | null) => void;
  hint?: string;
  error?: string;
  disabled?: boolean;
  rounded?: boolean;
  id?: string;
  'data-track'?: string;
  buttonIds?: Partial<Record<SignatureButton, string>>;
  buttonTracks?: Partial<Record<SignatureButton, string>>;
  className?: string;
}

export const SignatureInput = forwardRef<HTMLCanvasElement, SignatureInputProps>(
  (
    {
      label,
      labels,
      value,
      onChange,
      hint,
      error,
      disabled = false,
      rounded,
      id: idProp,
      'data-track': track,
      buttonIds,
      buttonTracks,
      className,
    },
    ref,
  ) => {
    const generatedId = useId();
    const id = idProp ?? generatedId;
    const fileRef = useRef<HTMLInputElement>(null);
    const uploadRef = useRef<HTMLButtonElement>(null);
    const { canvasRef, drawing, unreadable, strokes, readPhoto, clear } = useSignaturePad({
      value,
      onChange,
    });
    const mergedRef = useMergedRef(ref, canvasRef);
    const message = unreadable ? labels.unreadable : error;
    const isEmpty = !value && !drawing;

    const upload = ({ target }: ChangeEvent<HTMLInputElement>) => {
      const [file] = target.files ?? [];
      target.value = '';

      if (file) {
        void readPhoto(file);
      }
    };

    const clearAndRefocus = () => {
      uploadRef.current?.focus();
      clear();
    };

    return (
      <Field id={id} label={label} hint={hint} error={message} className={className}>
        <div
          data-color-scheme="light"
          className={signaturePadStyles({ state: message ? 'error' : 'default', disabled })}
        >
          <span aria-hidden className={signatureLineStyles} />
          {isEmpty && (
            <RichText as="span" variant="p3" aria-hidden className={signaturePlaceholderStyles}>
              {labels.empty}
            </RichText>
          )}
          <canvas
            ref={mergedRef}
            {...idAttributes(idProp, track)}
            id={id}
            role="img"
            aria-label={`${label}: ${isEmpty ? labels.empty : labels.signed}`}
            aria-describedby={fieldAria(id, { hint, error: message })['aria-describedby']}
            width={PAD.width}
            height={PAD.height}
            className={signatureCanvasStyles}
            {...strokes}
          />
        </div>
        <div className={signatureActionsStyles}>
          <Button
            ref={uploadRef}
            {...idAttributes(buttonIds?.upload, buttonTracks?.upload)}
            type="button"
            variant="secondary"
            size="lg"
            rounded={rounded}
            disabled={disabled}
            onClick={() => fileRef.current?.click()}
          >
            {labels.upload}
          </Button>
          <Button
            {...idAttributes(buttonIds?.clear, buttonTracks?.clear)}
            type="button"
            variant="ghost"
            size="lg"
            rounded={rounded}
            disabled={disabled || !value}
            onClick={clearAndRefocus}
          >
            {labels.clear}
          </Button>
          <input
            ref={fileRef}
            type="file"
            accept={ACCEPTED_IMAGES}
            aria-label={labels.upload}
            hidden
            onChange={upload}
          />
        </div>
      </Field>
    );
  },
);

SignatureInput.displayName = 'SignatureInput';
