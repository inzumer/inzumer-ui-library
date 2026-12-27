import { cn } from '@utils';
import { badgeStyles, type BadgeStyleProps } from '@components/atoms/Badge/Badge.styles';

export interface ChipStyleProps extends Omit<BadgeStyleProps, 'size' | 'uppercase'> {
  pressed?: boolean | undefined;
}

export const chipStyles = ({ pressed, className, ...frame }: ChipStyleProps): string =>
  cn(
    badgeStyles({ size: 'md', ...frame }),
    'transition disabled-state--self',
    'focus-ring',
    pressed ? 'ring-2 ring-current ring-inset' : 'hover:brightness-95',
    className,
  );
