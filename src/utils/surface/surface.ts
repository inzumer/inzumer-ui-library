import { cn } from '../cn';

const BORDERS = {
  none: 'border-0',
  default: 'border border-(--border-default)',
  strong: 'border border-(--border-strong)',
};

const ELEVATIONS = {
  none: 'shadow-none',
  card: 'elevation-card',
  floating: 'elevation-floating',
  overlay: 'elevation-overlay',
};

const RADII = {
  none: 'rounded-none',
  sm: 'rounded-sm',
  md: 'rounded-md',
  lg: 'rounded-lg',
  full: 'rounded-full',
  control: 'rounded-control',
  item: 'rounded-item',
  card: 'rounded-card',
  media: 'rounded-media',
};

const BACKGROUNDS = {
  none: 'bg-transparent',
  primary: 'bg-(--surface-primary)',
  secondary: 'bg-(--surface-secondary)',
  tertiary: 'bg-(--surface-tertiary)',
};

export interface FrameProps {
  border?: keyof typeof BORDERS | undefined;
  elevation?: keyof typeof ELEVATIONS | undefined;
  radius?: keyof typeof RADII | undefined;
}

export interface SurfaceProps extends FrameProps {
  background?: keyof typeof BACKGROUNDS | undefined;
}

export const surfaceStyles = ({ border, elevation, radius, background }: SurfaceProps): string =>
  cn(
    border && BORDERS[border],
    elevation && ELEVATIONS[elevation],
    radius && RADII[radius],
    background && BACKGROUNDS[background],
  );
