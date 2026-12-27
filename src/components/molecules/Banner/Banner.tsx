import { forwardRef, useId, type CSSProperties, type HTMLAttributes, type ReactNode } from 'react';
import { RichText, type RichTextVariant } from '@components/atoms/RichText';
import {
  BANNER_BACKGROUNDS,
  BANNER_IMAGE_ALIGN,
  bannerActionsStyles,
  bannerContentStyles,
  bannerDecorationStyles,
  bannerDescriptionStyles,
  bannerImageBackground,
  bannerMediaStyles,
  bannerStyles,
  bannerTextStyles,
  type BannerOverlayColor,
  type BannerOverlayPosition,
  type BannerStyleProps,
} from './Banner.styles';

export type { BannerOverlayColor, BannerOverlayPosition } from './Banner.styles';

export type BannerAppearance = NonNullable<BannerStyleProps['appearance']>;

export type BannerProps = Omit<HTMLAttributes<HTMLElement>, 'title'> &
  BannerStyleProps & {
    title: ReactNode;
    description?: ReactNode;
    actions?: ReactNode;
    media?: ReactNode;
    decoration?: ReactNode;
    image?: string;
    overlayColor?: BannerOverlayColor;
    overlayPosition?: BannerOverlayPosition;
    titleVariant?: RichTextVariant;
  };

const backgroundFor = (
  appearance: BannerAppearance,
  image: string | undefined,
  color: BannerOverlayColor,
  position: BannerOverlayPosition,
) => {
  if (appearance === 'image' && image) {
    return bannerImageBackground(image, color, position);
  }

  return appearance === 'gradient' || appearance === 'aurora'
    ? BANNER_BACKGROUNDS[appearance]
    : undefined;
};

export const Banner = forwardRef<HTMLElement, BannerProps>(
  (
    {
      title,
      description,
      actions,
      media,
      decoration,
      image,
      overlayColor = 'black',
      overlayPosition = 'left',
      appearance = 'subtle',
      align,
      titleVariant = 'h2',
      border,
      elevation,
      radius,
      className,
      style,
      ...props
    },
    ref,
  ) => {
    const titleId = useId();
    const isImage = appearance === 'image';
    const resolvedAlign = align ?? (isImage ? BANNER_IMAGE_ALIGN[overlayPosition] : 'start');
    const background = backgroundFor(appearance, image, overlayColor, overlayPosition);

    return (
      <section
        ref={ref}
        aria-labelledby={titleId}
        className={bannerStyles({
          appearance,
          align: resolvedAlign,
          overlayColor,
          overlayPosition,
          isolated: Boolean(decoration),
          border,
          elevation,
          radius,
          className,
        })}
        style={{ ...(background && { backgroundImage: background }), ...style } as CSSProperties}
        {...props}
      >
        {decoration && (
          <div aria-hidden="true" className={bannerDecorationStyles}>
            {decoration}
          </div>
        )}
        <div className={bannerContentStyles({ align: resolvedAlign, image: isImage })}>
          <RichText id={titleId} variant={titleVariant} bold className={bannerTextStyles}>
            {title}
          </RichText>
          {description && (
            <RichText variant="p1" className={bannerDescriptionStyles}>
              {description}
            </RichText>
          )}
          {actions && <div className={bannerActionsStyles}>{actions}</div>}
        </div>
        {media && <div className={bannerMediaStyles}>{media}</div>}
      </section>
    );
  },
);

Banner.displayName = 'Banner';
