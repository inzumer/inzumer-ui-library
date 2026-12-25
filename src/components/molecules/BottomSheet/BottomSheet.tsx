import { useDialogLayer, useScrollableRegion, useSwipeToClose } from '@hooks';
import { cn } from '@utils';
import { forwardRef, type HTMLAttributes, type ReactNode } from 'react';
import { Button } from '@components/atoms/Button';
import { iconStyles } from '@components/atoms/Icon/Icon.styles';
import { CloseIcon } from '@components/atoms/Icons';
import { RichText } from '@components/atoms/RichText';
import { dialogCloseStyles, dialogTitleWithCloseStyles } from '@styles/overlay';
import {
  bottomSheetBodyStyles,
  bottomSheetFooterStyles,
  bottomSheetHandleAreaStyles,
  bottomSheetHandleStyles,
  bottomSheetOverlayStyles,
  bottomSheetPanelStyles,
  bottomSheetTitleStyles,
} from './BottomSheet.styles';

const EXIT_DURATION_MS = 200;

export type BottomSheetProps = Omit<HTMLAttributes<HTMLDivElement>, 'title'> & {
  open: boolean;
  onClose: () => void;
  title?: ReactNode;
  footer?: ReactNode;
  closeLabel?: string;
  closeId?: string;
  closeTrack?: string;
  closeOnBackdropClick?: boolean;
  maxHeight?: 'default' | 'tall';
};

export const BottomSheet = forwardRef<HTMLDivElement, BottomSheetProps>(
  (
    {
      open,
      onClose,
      title,
      footer,
      closeLabel,
      closeId,
      closeTrack,
      closeOnBackdropClick = true,
      maxHeight = 'default',
      className,
      style,
      children,
      ...props
    },
    ref,
  ) => {
    const { mounted, visible, titleId, dialogProps } = useDialogLayer({
      open,
      onClose,
      ref,
      exitDurationMs: EXIT_DURATION_MS,
      closeOnBackdropClick,
    });
    const { offset, dragProps } = useSwipeToClose({ onClose });

    const bodyRegion = useScrollableRegion();

    if (!mounted) {
      return null;
    }

    const dragStyle =
      offset > 0 ? { transform: `translateY(${offset}px)`, transition: 'none' } : {};

    return (
      <div className={bottomSheetOverlayStyles({ visible })}>
        <div
          {...dialogProps(Boolean(title))}
          className={bottomSheetPanelStyles({ visible, maxHeight, className })}
          style={{ ...style, ...dragStyle }}
          {...props}
        >
          <div aria-hidden className={bottomSheetHandleAreaStyles} {...dragProps}>
            <div className={bottomSheetHandleStyles} />
          </div>
          {closeLabel && (
            <Button
              variant="ghost"
              size="icon"
              id={closeId}
              data-track={closeTrack}
              aria-label={closeLabel}
              onClick={onClose}
              className={dialogCloseStyles}
            >
              <CloseIcon className={iconStyles()} />
            </Button>
          )}
          {title && (
            <RichText
              as="h2"
              id={titleId}
              variant="s1"
              className={cn(bottomSheetTitleStyles, closeLabel && dialogTitleWithCloseStyles)}
            >
              {title}
            </RichText>
          )}
          <div {...bodyRegion} className={bottomSheetBodyStyles}>
            {children}
          </div>
          {footer && <div className={bottomSheetFooterStyles}>{footer}</div>}
        </div>
      </div>
    );
  },
);

BottomSheet.displayName = 'BottomSheet';
