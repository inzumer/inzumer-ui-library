import type { ComponentType, SVGProps } from 'react';
import { ICONS, type IconName } from '@components/atoms/Icons/registry';
import { iconStyles, type IconStyleProps } from './Icon.styles';

export type IconProps = Omit<SVGProps<SVGSVGElement>, 'children' | 'name'> &
  IconStyleProps & {
    label?: string;
  } & (
    | { name: IconName; icon?: never }
    | {
        icon: ComponentType<SVGProps<SVGSVGElement>>;
        name?: never;
      }
  );

export const Icon = ({ name, icon, size, className, label, ...props }: IconProps) => {
  const IconComponent = icon ?? ICONS[name as IconName];

  return (
    <IconComponent
      className={iconStyles({ size, className })}
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      {...props}
    />
  );
};

Icon.displayName = 'Icon';
