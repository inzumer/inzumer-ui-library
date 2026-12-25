import { useHorizontalScroll } from '@hooks';
import { cn, type PillTone } from '@utils';
import type { HTMLAttributes, ReactNode } from 'react';
import { type BadgeColors } from '@components/atoms/Badge';
import { Button } from '@components/atoms/Button';
import { Chip, type ChipProps } from '@components/atoms/Chip';
import { iconStyles } from '@components/atoms/Icon/Icon.styles';
import { ChevronLeftIcon, ChevronRightIcon } from '@components/atoms/Icons';
import {
  filterButtonStyles,
  filterChevronStyles,
  filterChipStyles,
  filterEdgeStyles,
  filterStyles,
  filterTrackStyles,
} from './Filter.styles';

export interface FilterOption<T extends string = string> {
  value: T;
  label: ReactNode;
  icon?: ReactNode;
  id?: string;
  track?: string;
  tone?: PillTone;
  colors?: BadgeColors;
}

export type FilterProps<T extends string = string> = Omit<
  HTMLAttributes<HTMLDivElement>,
  'onChange'
> &
  Pick<ChipProps, 'radius'> & {
    label: string;
    options: FilterOption<T>[];
    value: T;
    onChange: (value: T) => void;
    previousLabel: string;
    nextLabel: string;
    buttonIds?: { previous?: string; next?: string };
    buttonTracks?: { previous?: string; next?: string };
  };

export const Filter = <T extends string = string>({
  label,
  options,
  value,
  onChange,
  previousLabel,
  nextLabel,
  buttonIds = {},
  buttonTracks = {},
  radius,
  className,
  ...props
}: FilterProps<T>) => {
  const { ref, edges, update, scrollByPage } = useHorizontalScroll();

  const edge = (direction: 1 | -1) => {
    const Chevron = direction < 0 ? ChevronLeftIcon : ChevronRightIcon;

    return (
      <div className={filterEdgeStyles({ side: direction < 0 ? 'start' : 'end' })}>
        <Button
          id={direction < 0 ? buttonIds.previous : buttonIds.next}
          data-track={direction < 0 ? buttonTracks.previous : buttonTracks.next}
          type="button"
          variant="secondary"
          size="icon"
          className={filterButtonStyles}
          aria-label={direction < 0 ? previousLabel : nextLabel}
          onClick={() => scrollByPage(direction)}
        >
          <Chevron className={iconStyles({ className: filterChevronStyles })} />
        </Button>
      </div>
    );
  };

  return (
    <div className={cn(filterStyles, className)} {...props}>
      <div
        ref={ref}
        role="group"
        aria-label={label}
        className={filterTrackStyles}
        onScroll={update}
      >
        {options.map((option) => (
          <Chip
            key={option.value}
            id={option.id}
            data-track={option.track}
            pressed={option.value === value}
            icon={option.icon}
            tone={option.tone}
            colors={option.colors}
            radius={radius}
            className={filterChipStyles}
            onClick={() => onChange(option.value)}
          >
            {option.label}
          </Chip>
        ))}
      </div>
      {!edges.start && edge(-1)}
      {!edges.end && edge(1)}
    </div>
  );
};
