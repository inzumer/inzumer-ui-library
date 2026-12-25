import { forwardRef, type ImgHTMLAttributes } from 'react';
import { imageStyles, type ImageStyleProps } from './Image.styles';

export type ImageProps = Omit<ImgHTMLAttributes<HTMLImageElement>, 'alt'> &
  ImageStyleProps & {
    alt: string;
    lazy?: boolean;
  };

export const Image = forwardRef<HTMLImageElement, ImageProps>(
  ({ className, fit, rounded, lazy = true, loading, alt, ...props }, ref) => (
    <img
      ref={ref}
      alt={alt}
      loading={loading ?? (lazy ? 'lazy' : 'eager')}
      className={imageStyles({ fit, rounded, className })}
      {...props}
    />
  ),
);

Image.displayName = 'Image';
