import { cn } from '@utils';
import { focusRingStyles, insetFocusRingStyles } from '@styles/focus';
import { overlayBackdropStyles } from '@styles/overlay';

export interface ModalOverlayStyleProps {
  visible?: boolean | undefined;
}

export const modalOverlayStyles = ({ visible }: ModalOverlayStyleProps): string =>
  cn(overlayBackdropStyles, 'items-center', visible ? 'opacity-100' : 'opacity-0');

const MAX_HEIGHTS = {
  default: 'max-h-[80dvh]',
  tall: 'max-h-[90dvh]',
};

export interface ModalPanelStyleProps {
  visible?: boolean | undefined;
  maxHeight?: keyof typeof MAX_HEIGHTS | undefined;
  className?: string | undefined;
}

export const modalPanelStyles = ({
  visible,
  maxHeight = 'default',
  className,
}: ModalPanelStyleProps): string =>
  cn(
    'relative flex w-[90vw] max-w-[768px] flex-col overflow-hidden rounded-xl border border-(--border-default) bg-(--surface-secondary) p-6 shadow-lg',
    'transition-all duration-200 ease-out motion-reduce:transition-none',
    focusRingStyles,
    visible ? 'scale-100 opacity-100' : 'scale-95 opacity-0',
    MAX_HEIGHTS[maxHeight],
    className,
  );

export const modalTitleStyles = 'mb-4 shrink-0 text-lg font-semibold text-(--text-primary)';

export const modalBodyStyles = cn(
  'min-h-0 flex-1 overflow-y-auto overscroll-contain -mx-6 px-6 py-1',
  insetFocusRingStyles,
);

export const modalFooterStyles = 'mt-6 flex shrink-0 flex-wrap items-center justify-end gap-2';
