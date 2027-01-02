import { cn, surfaceStyles, type SurfaceProps } from '@utils';
import { scrollbarStyles } from '@styles/scrollbar';

export interface TableContainerStyleProps extends SurfaceProps {
  className?: string | undefined;
}

export const tableContainerStyles = ({ className, ...surface }: TableContainerStyleProps): string =>
  cn(
    'overflow-x-auto rounded-item border border-(--border-default) bg-(--surface-primary)',
    scrollbarStyles,
    surfaceStyles(surface),
    className,
  );

export const tableStyles = 'w-full min-w-80 text-left tabular-nums';

export interface TableCaptionStyleProps {
  hidden?: boolean | undefined;
}

export const tableCaptionStyles = ({ hidden }: TableCaptionStyleProps): string =>
  cn('p-3 text-left text-sm text-(--text-secondary)', hidden && 'sr-only');

export const tableHeadStyles = 'border-b border-(--border-default) text-sm text-(--text-secondary)';

export const tableRowStyles = 'border-b border-(--border-muted) last:border-0';

const ALIGNS = {
  start: 'text-left',
  end: 'text-right',
  center: 'text-center',
};

export interface TableCellStyleProps {
  align?: keyof typeof ALIGNS | undefined;
  className?: string | undefined;
}

export const tableCellStyles = ({ align = 'start', className }: TableCellStyleProps): string =>
  cn('p-3', ALIGNS[align], className);
