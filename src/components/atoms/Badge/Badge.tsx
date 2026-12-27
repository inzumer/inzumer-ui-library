import { PILL_TONES, type PillTone } from '@utils';
import { forwardRef, type CSSProperties, type HTMLAttributes, type ReactNode } from 'react';
import { badgeIconStyles, badgeStyles, type BadgeStyleProps } from './Badge.styles';

export interface BadgeColors {
  background: string;
  text: string;
}

export const badgeColorStyle = (
  { colors, tone }: { colors?: BadgeColors | undefined; tone?: PillTone | undefined },
  style?: CSSProperties,
): CSSProperties | undefined => {
  const chosen = colors ?? (tone ? PILL_TONES[tone] : undefined);

  return chosen
    ? ({ '--badge-bg': chosen.background, '--badge-text': chosen.text, ...style } as CSSProperties)
    : style;
};

export const BadgeIcon = ({ children }: { children: ReactNode }) => (
  <span aria-hidden className={badgeIconStyles}>
    {children}
  </span>
);

export type BadgeProps = HTMLAttributes<HTMLSpanElement> &
  BadgeStyleProps & {
    icon?: ReactNode | undefined;
    tone?: PillTone | undefined;
    colors?: BadgeColors | undefined;
  };

export const Badge = forwardRef<HTMLSpanElement, BadgeProps>(
  (
    {
      size,
      border,
      elevation,
      radius,
      uppercase,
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
    <span
      ref={ref}
      className={badgeStyles({ size, border, elevation, radius, uppercase, className })}
      style={badgeColorStyle({ colors, tone }, style)}
      {...props}
    >
      {icon && <BadgeIcon>{icon}</BadgeIcon>}
      {children}
    </span>
  ),
);

Badge.displayName = 'Badge';
