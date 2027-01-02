import { cn, surfaceStyles, type SurfaceProps } from '@utils';

export interface StatStyleProps extends SurfaceProps {
  className?: string | undefined;
}

export const statStyles = ({ className, ...surface }: StatStyleProps): string =>
  cn('panel rounded-card p-4', surfaceStyles(surface), className);

export const statValueStyles = 'my-1 break-words';

export const statUnitStyles = 'text-(--text-secondary)';
