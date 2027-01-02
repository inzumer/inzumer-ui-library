import { cn, surfaceStyles, type SurfaceProps } from '@utils';

export interface FigureStyleProps extends SurfaceProps {
  className?: string | undefined;
}

export const figureStyles = ({ className, ...surface }: FigureStyleProps): string =>
  cn('panel m-0 rounded-card p-4', surfaceStyles(surface), className);

export const figureUnitStyles = 'text-(--text-secondary)';

export const figureSummaryStyles = 'mt-2';

export const figureContentStyles = 'mt-3';

export const figureNotesStyles = 'mt-4 text-(--text-secondary)';

export const figureButtonStyles = 'mt-3';

export const figureTableStyles = 'mt-3';
