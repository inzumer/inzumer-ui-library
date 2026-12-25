import { cn } from '@utils';
import { badgeStyles, type BadgeStyleProps } from '@components/atoms/Badge/Badge.styles';
import { focusRingStyles } from '@styles/focus';

export interface ChipStyleProps extends Pick<BadgeStyleProps, 'radius' | 'className'> {
  pressed?: boolean | undefined;
}

export const chipStyles = ({ radius, pressed, className }: ChipStyleProps): string =>
  cn(
    badgeStyles({ size: 'md', radius }),
    'transition disabled:cursor-not-allowed disabled:opacity-50',
    focusRingStyles,
    pressed ? 'ring-2 ring-current ring-inset' : 'hover:brightness-95',
    className,
  );
