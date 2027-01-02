import { cn } from '@utils';
import { scrollbarStyles } from '@styles/scrollbar';

export interface ModalOverlayStyleProps {
  visible?: boolean | undefined;
}

export const modalOverlayStyles = ({ visible }: ModalOverlayStyleProps): string =>
  cn('panel__backdrop transition-panel', 'items-center', visible ? 'opacity-100' : 'opacity-0');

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
    'relative flex w-[90vw] max-w-[768px] flex-col overflow-hidden rounded-card panel p-6 elevation-overlay',
    'transition-panel focus-ring',
    visible ? 'scale-100 opacity-100' : 'scale-95 opacity-0',
    MAX_HEIGHTS[maxHeight],
    className,
  );

export const modalTitleStyles = 'mb-4 shrink-0 panel__title';

export const modalBodyStyles = cn('panel__body focus-ring--inset', scrollbarStyles);

export const modalFooterStyles = 'panel__footer flex-wrap';
