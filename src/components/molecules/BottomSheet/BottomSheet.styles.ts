import { cn } from '@utils';
import { insetFocusRingStyles } from '@styles/focus';
import { overlayBackdropStyles } from '@styles/overlay';

export interface BottomSheetOverlayStyleProps {
  visible?: boolean | undefined;
}

export const bottomSheetOverlayStyles = ({ visible }: BottomSheetOverlayStyleProps): string =>
  cn(overlayBackdropStyles, 'items-end', visible ? 'opacity-100' : 'opacity-0');

const MAX_HEIGHTS = {
  default: 'max-h-[80dvh]',
  tall: 'max-h-[90dvh]',
};

export interface BottomSheetPanelStyleProps {
  visible?: boolean | undefined;
  maxHeight?: keyof typeof MAX_HEIGHTS | undefined;
  className?: string | undefined;
}

export const bottomSheetPanelStyles = ({
  visible,
  maxHeight = 'default',
  className,
}: BottomSheetPanelStyleProps): string =>
  cn(
    'relative flex w-full max-w-[768px] flex-col overflow-hidden rounded-t-3xl border border-b-0 border-(--border-default)',
    'bg-(--surface-secondary) p-6 shadow-lg',
    'pb-[calc(theme(spacing.4)_+_env(safe-area-inset-bottom))]',
    'transition-transform duration-200 ease-out motion-reduce:transition-none',
    insetFocusRingStyles,
    visible ? 'translate-y-0' : 'translate-y-full',
    MAX_HEIGHTS[maxHeight],
    className,
  );

export const bottomSheetHandleAreaStyles =
  '-mx-6 -mt-6 mb-2 flex h-11 shrink-0 cursor-grab touch-none items-center justify-center active:cursor-grabbing';

export const bottomSheetHandleStyles = 'h-1.5 w-10 rounded-full bg-(--border-strong)';

export const bottomSheetTitleStyles = 'mb-4 shrink-0 text-lg font-semibold text-(--text-primary)';

export const bottomSheetBodyStyles = cn(
  'min-h-0 flex-1 overflow-y-auto overscroll-contain -mx-6 px-6 py-1',
  insetFocusRingStyles,
);

export const bottomSheetFooterStyles = 'mt-6 flex shrink-0 items-center justify-end gap-2';
