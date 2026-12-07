import type { SVGProps } from 'react';
import { SPECIALTY_PATHS, type Specialty } from './specialties';

export type SpecialtyIconProps = Omit<SVGProps<SVGSVGElement>, 'children'> & {
  specialty: Specialty;
};

/** Line icon of a medical specialty (20×20, current text color), hidden from assistive tech. */
export const SpecialtyIcon = ({ specialty, ...props }: SpecialtyIconProps) => (
  <svg
    viewBox="0 0 20 20"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.25}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden
    {...props}
  >
    {SPECIALTY_PATHS[specialty].map((path) => (
      <path key={path} d={path} />
    ))}
  </svg>
);
