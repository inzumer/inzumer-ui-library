import { cn } from '@utils';
import { FIELD_STATES, fieldControlStyles } from '@components/atoms/Field/Field.styles';

export interface SignaturePadStyleProps {
  state?: keyof typeof FIELD_STATES | undefined;
  disabled?: boolean | undefined;
}

export const signaturePadStyles = ({
  state = 'default',
  disabled,
}: SignaturePadStyleProps = {}): string =>
  cn(
    fieldControlStyles,
    'relative aspect-5/2 overflow-hidden',
    FIELD_STATES[state],
    disabled && 'pointer-events-none disabled-state',
  );

export const signatureCanvasStyles =
  'absolute inset-0 size-full cursor-crosshair touch-none text-(--text-primary)';

export const signatureLineStyles =
  'pointer-events-none absolute inset-x-8 bottom-1/4 border-b border-(--input-border)';

export const signaturePlaceholderStyles =
  'pointer-events-none absolute inset-x-8 top-1/3 text-center text-(--text-secondary)';

export const signatureActionsStyles = 'flex flex-wrap gap-2';
