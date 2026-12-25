import { useMarquee } from '@hooks';
import { cn } from '@utils';
import { forwardRef, useRef, useState, type CSSProperties, type HTMLAttributes } from 'react';
import { Button } from '@components/atoms/Button';
import { iconStyles } from '@components/atoms/Icon/Icon.styles';
import { PauseIcon, PlayArrowIcon } from '@components/atoms/Icons';
import {
  marqueeButtonStyles,
  marqueeGroupStyles,
  marqueeStyles,
  marqueeTrackStyles,
  marqueeViewportStyles,
} from './Marquee.styles';

export type MarqueeProps = HTMLAttributes<HTMLDivElement> & {
  label: string;
  duration?: number;
  direction?: 'left' | 'right';
  gap?: string;
  pauseLabel?: string;
  playLabel?: string;
  buttonId?: string;
  buttonTrack?: string;
};

export const Marquee = forwardRef<HTMLDivElement, MarqueeProps>(
  (
    {
      label,
      duration = 30,
      direction = 'left',
      gap = '20px',
      pauseLabel = 'Pause',
      playLabel = 'Play',
      buttonId,
      buttonTrack,
      className,
      style,
      children,
      ...props
    },
    ref,
  ) => {
    const trackRef = useRef<HTMLDivElement>(null);
    const [stopped, setStopped] = useState(false);
    const [hovered, setHovered] = useState(false);
    const { animated } = useMarquee(trackRef, {
      duration,
      direction,
      paused: stopped || hovered,
    });

    return (
      <div
        ref={ref}
        role="region"
        aria-label={label}
        className={cn(marqueeStyles, className)}
        style={{ '--marquee-gap': gap, ...style } as CSSProperties}
        {...props}
      >
        <div
          className={marqueeViewportStyles(animated)}
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          onFocus={() => setHovered(true)}
          onBlur={() => setHovered(false)}
        >
          <div ref={trackRef} className={marqueeTrackStyles}>
            <div className={marqueeGroupStyles}>{children}</div>
            {animated && (
              <div aria-hidden inert className={marqueeGroupStyles}>
                {children}
              </div>
            )}
          </div>
        </div>
        {animated && (
          <Button
            id={buttonId}
            data-track={buttonTrack}
            type="button"
            variant="ghost"
            size="icon"
            className={marqueeButtonStyles}
            aria-label={stopped ? playLabel : pauseLabel}
            onClick={() => setStopped((value) => !value)}
          >
            {stopped ? (
              <PlayArrowIcon className={iconStyles()} />
            ) : (
              <PauseIcon className={iconStyles()} />
            )}
          </Button>
        )}
      </div>
    );
  },
);

Marquee.displayName = 'Marquee';
