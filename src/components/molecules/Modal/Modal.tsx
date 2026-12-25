import { useDialogLayer, useMediaQuery, useScrollableRegion } from '@hooks';
import { cn } from '@utils';
import { forwardRef, type HTMLAttributes, type ReactNode } from 'react';
import { Button } from '@components/atoms/Button';
import { iconStyles } from '@components/atoms/Icon/Icon.styles';
import { CloseIcon } from '@components/atoms/Icons';
import { RichText } from '@components/atoms/RichText';
import { BottomSheet } from '@components/molecules/BottomSheet';
import { dialogCloseStyles, dialogTitleWithCloseStyles } from '@styles/overlay';
import {
  modalBodyStyles,
  modalFooterStyles,
  modalOverlayStyles,
  modalPanelStyles,
  modalTitleStyles,
} from './Modal.styles';

const EXIT_DURATION_MS = 200;

const MOBILE_QUERY = '(max-width: 47.99rem)';

export type ModalProps = Omit<HTMLAttributes<HTMLDivElement>, 'title'> & {
  open: boolean;
  onClose: () => void;
  title?: ReactNode;
  footer?: ReactNode;
  closeLabel?: string;
  closeId?: string;
  closeTrack?: string;
  closeOnBackdropClick?: boolean;
  maxHeight?: 'default' | 'tall';
  mobileVariant?: 'modal' | 'sheet';
};

const CenteredModal = forwardRef<HTMLDivElement, Omit<ModalProps, 'mobileVariant'>>(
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

    const bodyRegion = useScrollableRegion();

    if (!mounted) {
      return null;
    }

    return (
      <div className={modalOverlayStyles({ visible })}>
        <div
          {...dialogProps(Boolean(title))}
          className={modalPanelStyles({ visible, maxHeight, className })}
          {...props}
        >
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
              className={cn(modalTitleStyles, closeLabel && dialogTitleWithCloseStyles)}
            >
              {title}
            </RichText>
          )}
          <div {...bodyRegion} className={modalBodyStyles}>
            {children}
          </div>
          {footer && <div className={modalFooterStyles}>{footer}</div>}
        </div>
      </div>
    );
  },
);

CenteredModal.displayName = 'CenteredModal';

export const Modal = forwardRef<HTMLDivElement, ModalProps>(
  ({ mobileVariant = 'modal', ...props }, ref) => {
    const isMobile = useMediaQuery(MOBILE_QUERY);

    return mobileVariant === 'sheet' && isMobile ? (
      <BottomSheet ref={ref} {...props} />
    ) : (
      <CenteredModal ref={ref} {...props} />
    );
  },
);

Modal.displayName = 'Modal';
