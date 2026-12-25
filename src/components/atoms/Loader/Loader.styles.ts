import { cn } from '@utils';
import { overlayBackdropStyles } from '@styles/overlay';

const LAYOUTS = {
  inline: 'flex-row',
  stacked: 'flex-col justify-center text-center',
};

const SCREEN =
  'text-white [&_span]:text-lg [&_span]:font-semibold [&_span]:text-white [&_span]:drop-shadow-md';

export interface LoaderStyleProps {
  layout?: keyof typeof LAYOUTS | undefined;
  screen?: boolean | undefined;
  className?: string | undefined;
}

export const loaderStyles = ({ layout = 'inline', screen, className }: LoaderStyleProps): string =>
  cn(
    'inline-flex items-center gap-3 text-(--text-secondary)',
    LAYOUTS[screen ? 'stacked' : layout],
    screen && SCREEN,
    className,
  );

const EFFECTS = {
  spin: 'animate-spin motion-reduce:animate-[pulse_2.4s_ease-in-out_infinite]',
  pulse: 'animate-pulse motion-reduce:animate-[pulse_2.4s_ease-in-out_infinite]',
};

const SIZES = {
  sm: 'size-5',
  md: 'size-10',
  lg: 'size-16',
  xl: 'size-24',
};

const SPEEDS = {
  normal: '',
  slow: '[animation-duration:2s]',
  fast: '[animation-duration:0.6s]',
};

export interface LoaderMarkStyleProps {
  effect?: keyof typeof EFFECTS | undefined;
  size?: keyof typeof SIZES | undefined;
  speed?: keyof typeof SPEEDS | undefined;
}

export const loaderMarkStyles = ({
  effect = 'spin',
  size = 'md',
  speed = 'normal',
}: LoaderMarkStyleProps): string =>
  cn(
    'inline-flex shrink-0 items-center justify-center *:size-full [&>img]:object-contain',
    EFFECTS[effect],
    SIZES[size],
    SPEEDS[speed],
  );

export const loaderRingStyles =
  'block rounded-full border-[3px] border-(--border-default) border-t-(--btn-primary-bg)';

export const loaderMessageStyles = 'min-h-[3em] max-w-72 text-center text-(--text-secondary)';

export const loaderScreenStyles = cn(
  overlayBackdropStyles,
  'items-center bg-black/75 backdrop-blur-md',
);

export const loaderScreenPanelStyles = 'flex max-w-[90vw] flex-col items-center outline-hidden';
