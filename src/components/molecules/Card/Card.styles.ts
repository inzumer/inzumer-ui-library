import { cn, surfaceStyles, type SurfaceProps } from '@utils';

export interface CardStyleProps extends SurfaceProps {
  padding?: boolean | undefined;
  className?: string | undefined;
}

export const cardStyles = ({ padding = true, className, ...surface }: CardStyleProps): string =>
  cn('panel rounded-card elevation-card', padding && 'p-6', surfaceStyles(surface), className);

export const cardHeaderStyles = 'flex flex-col gap-1.5 p-6';

export const cardTitleStyles = 'panel__title leading-none';

export const cardDescriptionStyles = 'panel__description';

export const cardContentStyles = 'px-6 pb-6';

export const cardFooterStyles = 'flex items-center px-6 pb-6';
