import type { PillTone } from '@utils';
import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from 'react';
import { badgeColorStyle, BadgeIcon, type BadgeColors } from '@components/atoms/Badge';
import { chipStyles, type ChipStyleProps } from './Chip.styles';

export type ChipProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'type'> &
  Omit<ChipStyleProps, 'className'> & {
    icon?: ReactNode | undefined;
    tone?: PillTone | undefined;
    colors?: BadgeColors | undefined;
  };

export const Chip = forwardRef<HTMLButtonElement, ChipProps>(
  (
    {
      pressed,
      border,
      elevation,
      radius,
      icon,
      tone,
      colors,
      className,
      style,
      children,
      ...props
    },
    ref,
  ) => (
    <button
      ref={ref}
      type="button"
      aria-pressed={pressed}
      className={chipStyles({ pressed, border, elevation, radius, className })}
      style={badgeColorStyle({ colors, tone }, style)}
      data-testid={props.id}
      {...props}
    >
      {icon && <BadgeIcon>{icon}</BadgeIcon>}
      {children}
    </button>
  ),
);

Chip.displayName = 'Chip';
