import { useAnnouncementFocus, useDelayedUnmount, useMergedRef } from '@hooks';
import { idAttributes, STATUS_TONES, type StatusTone } from '@utils';
import {
  forwardRef,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type HTMLAttributes,
  type KeyboardEvent,
  type ReactNode,
} from 'react';
import {
  snackbarActionStyles,
  snackbarStyles,
  snackbarWrapperStyles,
  type SnackbarStyleProps,
} from './Snackbar.styles';

const EXIT_DURATION_MS = 200;

export type SnackbarAction = {
  label: string;
  onClick: () => void;
  id?: string;
  track?: string;
};

export type SnackbarProps = Omit<HTMLAttributes<HTMLDivElement>, 'children'> &
  Omit<SnackbarStyleProps, 'visible'> & {
    open: boolean;
    onClose: () => void;
    message: ReactNode;
    duration?: number;
    status?: StatusTone | undefined;
    action?: SnackbarAction | undefined;
    focusOnOpen?: boolean | undefined;
  };

export const Snackbar = forwardRef<HTMLDivElement, SnackbarProps>(
  (
    {
      open,
      onClose,
      message,
      status = 'info',
      duration = 4000,
      action,
      focusOnOpen = true,
      className,
      style,
      onKeyDown,
      ...props
    },
    ref,
  ) => {
    const { mounted, visible } = useDelayedUnmount(open, EXIT_DURATION_MS);
    const panelRef = useRef<HTMLDivElement | null>(null);
    const setPanelRef = useMergedRef(ref, panelRef);
    const [hovered, setHovered] = useState(false);
    const [actionFocused, setActionFocused] = useState(false);
    const paused = hovered || actionFocused;

    useAnnouncementFocus(focusOnOpen && open && mounted, panelRef);

    useEffect(() => {
      if (!open || !duration || paused) {
        return;
      }

      const timeoutId = setTimeout(onClose, duration);

      return () => clearTimeout(timeoutId);
    }, [open, duration, onClose, paused]);

    useEffect(
      () => () => {
        setHovered(false);
        setActionFocused(false);
      },
      [open],
    );

    if (!mounted) {
      return null;
    }

    const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
      onKeyDown?.(event);

      if (event.key === 'Escape') {
        event.stopPropagation();
        onClose();
      }
    };

    const tone = STATUS_TONES[status];

    return (
      <div className={snackbarWrapperStyles}>
        <div
          ref={setPanelRef}
          tabIndex={-1}
          onKeyDown={handleKeyDown}
          onPointerEnter={() => setHovered(true)}
          onPointerLeave={() => setHovered(false)}
          role={status === 'error' ? 'alert' : 'status'}
          className={snackbarStyles({ visible, className })}
          style={
            {
              '--snackbar-bg': tone.background,
              '--snackbar-text': tone.text,
              ...style,
            } as CSSProperties
          }
          {...props}
        >
          {message}
          {action && (
            <button
              type="button"
              {...idAttributes(action.id, action.track)}
              className={snackbarActionStyles}
              onFocus={() => setActionFocused(true)}
              onBlur={() => setActionFocused(false)}
              onClick={() => {
                action.onClick();
                onClose();
              }}
            >
              {action.label}
            </button>
          )}
        </div>
      </div>
    );
  },
);

Snackbar.displayName = 'Snackbar';
