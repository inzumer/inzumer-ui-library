import { cn, surfaceStyles, type FrameProps } from '@utils';

const rgb = (token: string, alpha = 1) => `rgb(var(${token}) / ${alpha})`;

export const BANNER_BACKGROUNDS = {
  gradient: `linear-gradient(120deg, ${rgb('--color-primary-900')}, ${rgb('--color-primary-600')})`,
  aurora: [
    `radial-gradient(circle at 15% 20%, ${rgb('--color-info-500', 0.55)}, transparent 45%)`,
    `radial-gradient(circle at 85% 10%, ${rgb('--color-primary-400', 0.5)}, transparent 40%)`,
    `linear-gradient(135deg, ${rgb('--color-primary-950')}, ${rgb('--color-primary-800')})`,
  ].join(', '),
} as const;

export const BANNER_OVERLAY_COLORS = {
  black: '0 0 0',
  white: '255 255 255',
  primary: 'var(--color-primary-900)',
  info: 'var(--color-info-900)',
  success: 'var(--color-success-900)',
  warning: 'var(--color-warning-900)',
  danger: 'var(--color-danger-900)',
  neutral: 'var(--color-neutral-950)',
} as const;

export type BannerOverlayColor = keyof typeof BANNER_OVERLAY_COLORS;

export type BannerOverlayPosition = 'left' | 'right' | 'top' | 'bottom' | 'center' | 'full';

const overlayGradient = (position: BannerOverlayPosition, color: string) => {
  const tint = (alpha: number) => `rgb(${color} / ${alpha})`;
  const fade = `${tint(0.92)}, ${tint(0.8)} 40%, ${tint(0)}`;
  const angles = { left: '90deg', right: '270deg', top: '180deg', bottom: '0deg' } as const;

  if (position === 'center') {
    return `radial-gradient(ellipse at center, ${tint(0.85)}, ${tint(0.7)} 45%, ${tint(0.2)})`;
  }

  if (position === 'full') {
    return `linear-gradient(${tint(0.7)}, ${tint(0.7)})`;
  }

  return `linear-gradient(${angles[position]}, ${fade})`;
};

export const bannerImageBackground = (
  src: string,
  color: BannerOverlayColor = 'black',
  position: BannerOverlayPosition = 'left',
) => `${overlayGradient(position, BANNER_OVERLAY_COLORS[color])}, url("${src}")`;

const BANNER_IMAGE_PLACEMENT: Record<BannerOverlayPosition, string> = {
  left: 'justify-center',
  right: 'justify-center',
  top: 'justify-start',
  bottom: 'justify-end',
  center: 'justify-center',
  full: 'justify-center',
};

export const BANNER_IMAGE_ALIGN = {
  left: 'start',
  right: 'end',
  top: 'center',
  bottom: 'center',
  center: 'center',
  full: 'start',
} as const satisfies Record<BannerOverlayPosition, 'start' | 'center' | 'end'>;

const APPEARANCES = {
  subtle: 'bg-(--surface-secondary) text-(--text-primary)',
  inverse: 'bg-(--surface-inverse) text-(--text-inverse)',
  gradient: 'text-white',
  aurora: 'text-white',
  image: '',
};

const IMAGE = 'min-h-96 md:flex-col md:items-stretch';

const DARK_TEXT = 'text-[rgb(var(--color-neutral-950))]';

const ALIGNS = {
  start: 'text-left',
  center: 'text-center md:flex-col',
  end: 'text-right',
};

export interface BannerStyleProps extends FrameProps {
  appearance?: keyof typeof APPEARANCES | undefined;
  align?: keyof typeof ALIGNS | undefined;
  overlayColor?: BannerOverlayColor | undefined;
  overlayPosition?: BannerOverlayPosition | undefined;
  isolated?: boolean | undefined;
  className?: string | undefined;
}

export const bannerStyles = ({
  appearance = 'subtle',
  align = 'start',
  overlayColor = 'black',
  overlayPosition = 'left',
  isolated,
  className,
  ...frame
}: BannerStyleProps): string =>
  cn(
    'relative flex flex-col gap-6 overflow-hidden rounded-media bg-cover bg-center px-6 py-10 md:flex-row md:items-center md:px-12',
    APPEARANCES[appearance],
    ALIGNS[align],
    isolated && 'isolate',
    appearance === 'image' && IMAGE,
    appearance === 'image' && BANNER_IMAGE_PLACEMENT[overlayPosition],
    appearance === 'image' && (overlayColor === 'white' ? DARK_TEXT : 'text-white'),
    surfaceStyles(frame),
    className,
  );

const BANNER_CONTENT_ALIGNS = {
  start: 'items-start',
  center: 'items-center',
  end: 'items-end',
};

export interface BannerContentStyleProps {
  align?: keyof typeof BANNER_CONTENT_ALIGNS | undefined;
  image?: boolean | undefined;
}

export const bannerContentStyles = ({ align = 'start', image }: BannerContentStyleProps): string =>
  cn('flex flex-1 flex-col gap-3', BANNER_CONTENT_ALIGNS[align], image && 'flex-none');

export const bannerDecorationStyles = 'pointer-events-none absolute inset-0 -z-10';

export const bannerTextStyles = 'max-w-2xl text-inherit';

export const bannerDescriptionStyles = 'max-w-2xl text-inherit opacity-90';

export const bannerActionsStyles = 'mt-3 flex flex-wrap gap-3';

export const bannerMediaStyles = 'shrink-0 md:w-2/5';
