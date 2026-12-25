import { cn } from '@utils';

const UNDERLINES = {
  always: 'underline underline-offset-4',
  hover: 'underline-offset-4 hover:underline',
  none: 'no-underline',
};

export interface LinkStyleProps {
  underline?: keyof typeof UNDERLINES | undefined;
  className?: string | undefined;
}

export const linkStyles = ({ underline = 'hover', className }: LinkStyleProps): string =>
  cn(
    'text-(--text-link) transition-colors duration-150 ease-in-out',
    'hover:text-(--text-link-hover)',
    UNDERLINES[underline],
    className,
  );
