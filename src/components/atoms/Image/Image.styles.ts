import { cn } from '@utils';

const FITS = {
  cover: 'object-cover',
  contain: 'object-contain',
  fill: 'object-fill',
};

const ROUNDEDS = {
  none: '',
  md: 'rounded-md',
  full: 'rounded-full',
};

export interface ImageStyleProps {
  fit?: keyof typeof FITS | undefined;
  rounded?: keyof typeof ROUNDEDS | undefined;
  className?: string | undefined;
}

export const imageStyles = ({
  fit = 'cover',
  rounded = 'none',
  className,
}: ImageStyleProps): string => cn('block max-w-full', FITS[fit], ROUNDEDS[rounded], className);
