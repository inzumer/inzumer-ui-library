import { cn } from '@utils';

const SIZES = {
  sm: 'h-4 w-4',
  md: 'h-5 w-5',
  lg: 'h-6 w-6',
};

export interface IconStyleProps {
  size?: keyof typeof SIZES | undefined;
  className?: string | undefined;
}

export const iconStyles = ({ size = 'md', className }: IconStyleProps = {}): string =>
  cn('inline-block shrink-0', SIZES[size], className);
