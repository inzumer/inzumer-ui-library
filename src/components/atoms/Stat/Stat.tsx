import type { SurfaceProps } from '@utils';
import { forwardRef, type HTMLAttributes, type ReactNode } from 'react';
import { RichText } from '@components/atoms/RichText';
import { statStyles, statUnitStyles, statValueStyles } from './Stat.styles';

export type StatProps = HTMLAttributes<HTMLDivElement> &
  SurfaceProps & {
    label: ReactNode;
    value: ReactNode;
    unit?: ReactNode;
    detail?: ReactNode;
  };

export const Stat = forwardRef<HTMLDivElement, StatProps>(
  (
    { label, value, unit, detail, border, elevation, radius, background, className, ...props },
    ref,
  ) => (
    <div
      ref={ref}
      className={statStyles({ border, elevation, radius, background, className })}
      {...props}
    >
      <RichText variant="p2">{label}</RichText>
      <RichText as="p" variant="h2" bold className={statValueStyles}>
        {value}
      </RichText>
      {unit && (
        <RichText variant="p3" className={statUnitStyles}>
          {unit}
        </RichText>
      )}
      {detail && <RichText variant="p3">{detail}</RichText>}
    </div>
  ),
);

Stat.displayName = 'Stat';
