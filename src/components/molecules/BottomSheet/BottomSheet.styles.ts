import { cn } from '@utils';
import { scrollbarStyles } from '@styles/scrollbar';

export interface BottomSheetOverlayStyleProps {
  visible?: boolean | undefined;
}

export const bottomSheetOverlayStyles = ({ visible }: BottomSheetOverlayStyleProps): string =>
  cn('panel__backdrop transition-panel', 'items-end', visible ? 'opacity-100' : 'opacity-0');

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
    'relative flex w-full max-w-[768px] flex-col overflow-hidden rounded-t-3xl panel border-b-0',
    'p-6 elevation-overlay',
    'pb-safe-4',
    'transition-panel focus-ring--inset',
    visible ? 'translate-y-0' : 'translate-y-full',
    MAX_HEIGHTS[maxHeight],
    className,
  );

export const bottomSheetHandleAreaStyles =
  '-mx-6 -mt-6 mb-2 flex touch-target--height shrink-0 cursor-grab touch-none items-center justify-center active:cursor-grabbing';

export const bottomSheetHandleStyles = 'h-1.5 w-10 rounded-full bg-(--border-strong)';

export const bottomSheetTitleStyles = 'mb-4 shrink-0 panel__title';

export const bottomSheetBodyStyles = cn('panel__body focus-ring--inset', scrollbarStyles);

export const bottomSheetFooterStyles = 'panel__footer';
