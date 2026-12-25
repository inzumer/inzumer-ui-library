import { useDialogLayer } from '@hooks';
import { cn } from '@utils';
import { forwardRef, type HTMLAttributes, type ReactNode } from 'react';
import { Button } from '@components/atoms/Button';
import { iconStyles } from '@components/atoms/Icon/Icon.styles';
import { CloseIcon } from '@components/atoms/Icons';
import { RichText } from '@components/atoms/RichText';
import {
  drawerFooterStyles,
  drawerHeaderStyles,
  drawerOverlayStyles,
  drawerPanelStyles,
  drawerTitleStyles,
  type DrawerPanelStyleProps,
} from './Drawer.styles';

const EXIT_DURATION_MS = 200;

export type DrawerProps = Omit<HTMLAttributes<HTMLDivElement>, 'title'> &
  Pick<DrawerPanelStyleProps, 'side' | 'size'> & {
    open: boolean;
    onClose: () => void;
    title?: ReactNode;
    titleClassName?: string;
    closeLabel?: string;
    closeId?: string;
    closeTrack?: string;
    footer?: ReactNode;
    closeOnBackdropClick?: boolean;
  };

export const Drawer = forwardRef<HTMLDivElement, DrawerProps>(
  (
    {
      open,
      onClose,
      side,
      size,
      title,
      titleClassName,
      closeLabel,
      closeId,
      closeTrack,
      footer,
      closeOnBackdropClick = true,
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

    if (!mounted) {
      return null;
    }

    return (
      <div className="fixed inset-0 layer-overlay">
        <div aria-hidden="true" className={drawerOverlayStyles({ visible })} />
        <div
          {...dialogProps(Boolean(title))}
          className={drawerPanelStyles({ side, size, visible, className })}
          {...props}
        >
          {(title || closeLabel) && (
            <div className={drawerHeaderStyles}>
              {title && (
                <RichText
                  as="h2"
                  id={titleId}
                  variant="s1"
                  className={cn(drawerTitleStyles, titleClassName)}
                >
                  {title}
                </RichText>
              )}
              {closeLabel && (
                <Button
                  variant="ghost"
                  size="icon"
                  id={closeId}
                  data-track={closeTrack}
                  aria-label={closeLabel}
                  onClick={onClose}
                  className="ml-auto touch-target"
                >
                  <CloseIcon className={iconStyles()} />
                </Button>
              )}
            </div>
          )}
          {children}
          {footer && <div className={drawerFooterStyles}>{footer}</div>}
        </div>
      </div>
    );
  },
);

Drawer.displayName = 'Drawer';
