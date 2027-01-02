import { cn } from '@utils';
import { scrollbarStyles } from '@styles/scrollbar';

export interface DrawerOverlayStyleProps {
  visible?: boolean | undefined;
}

export const drawerOverlayStyles = ({ visible }: DrawerOverlayStyleProps): string =>
  cn(
    'absolute inset-0 bg-(--surface-overlay) transition-panel',
    visible ? 'opacity-100' : 'opacity-0',
  );

const SIDES = {
  left: 'left-0 border-r pl-safe-4',
  right: 'right-0 border-l pr-safe-4',
};

const HIDDEN = {
  left: '-translate-x-full',
  right: 'translate-x-full',
};

const SIZES = {
  sm: 'max-w-[320px]',
  md: 'max-w-[480px]',
  lg: 'max-w-[640px]',
  full: 'max-w-none border-0 shadow-none',
};

export interface DrawerPanelStyleProps {
  side?: keyof typeof SIDES | undefined;
  visible?: boolean | undefined;
  size?: keyof typeof SIZES | undefined;
  className?: string | undefined;
}

export const drawerPanelStyles = ({
  side = 'right',
  visible,
  size = 'sm',
  className,
}: DrawerPanelStyleProps): string =>
  cn(
    'absolute inset-y-0 flex w-full flex-col gap-6 overflow-y-auto overscroll-contain',
    scrollbarStyles,
    'pt-safe-4 pb-safe-4',
    'border-(--border-default) bg-(--surface-primary) p-6 elevation-overlay--side',
    'transition-panel focus-ring--inset',
    SIDES[side],
    visible ? 'translate-x-0' : HIDDEN[side],
    SIZES[size],
    className,
  );

export const drawerHeaderStyles = 'flex items-center justify-between gap-4';

export const drawerTitleStyles = 'panel__title';

export const drawerFooterStyles = 'mt-auto flex flex-col gap-4';
