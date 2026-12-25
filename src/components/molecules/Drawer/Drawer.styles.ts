import { cn } from '@utils';
import { insetFocusRingStyles } from '@styles/focus';

export interface DrawerOverlayStyleProps {
  visible?: boolean | undefined;
}

export const drawerOverlayStyles = ({ visible }: DrawerOverlayStyleProps): string =>
  cn(
    'absolute inset-0 bg-(--surface-overlay) transition-opacity duration-200 ease-out motion-reduce:transition-none',
    visible ? 'opacity-100' : 'opacity-0',
  );

const SIDES = {
  left: 'left-0 border-r pl-[calc(theme(spacing.4)_+_env(safe-area-inset-left))]',
  right: 'right-0 border-l pr-[calc(theme(spacing.4)_+_env(safe-area-inset-right))]',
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
    'pt-[calc(theme(spacing.4)_+_env(safe-area-inset-top))] pb-[calc(theme(spacing.4)_+_env(safe-area-inset-bottom))]',
    'border-(--border-default) bg-(--surface-primary) p-6 shadow-xl',
    'transition-transform duration-200 ease-out motion-reduce:transition-none',
    insetFocusRingStyles,
    SIDES[side],
    visible ? 'translate-x-0' : HIDDEN[side],
    SIZES[size],
    className,
  );

export const drawerHeaderStyles = 'flex items-center justify-between gap-4';

export const drawerTitleStyles = 'text-lg font-semibold text-(--text-primary)';

export const drawerFooterStyles = 'mt-auto flex flex-col gap-4';
