import { cn, idAttributes, type SurfaceProps } from '@utils';
import { forwardRef, type DetailsHTMLAttributes, type ReactNode } from 'react';
import { iconStyles } from '@components/atoms/Icon/Icon.styles';
import { ExpandMoreIcon } from '@components/atoms/Icons';
import {
  accordionChevronStyles,
  accordionContentStyles,
  accordionStyles,
  accordionSummaryStyles,
} from './Accordion.styles';

export type AccordionProps = Omit<DetailsHTMLAttributes<HTMLDetailsElement>, 'title'> &
  SurfaceProps & {
    summary: ReactNode;
    summaryId?: string;
    summaryTrack?: string;
    summaryClassName?: string;
    contentClassName?: string;
  };

export const Accordion = forwardRef<HTMLDetailsElement, AccordionProps>(
  (
    {
      summary,
      summaryId,
      summaryTrack,
      summaryClassName,
      contentClassName,
      border,
      elevation,
      radius,
      background,
      className,
      children,
      ...props
    },
    ref,
  ) => (
    <details
      ref={ref}
      className={accordionStyles({ border, elevation, radius, background, className })}
      {...props}
    >
      <summary
        {...idAttributes(summaryId, summaryTrack)}
        className={cn(accordionSummaryStyles, summaryClassName)}
      >
        {summary}
        <ExpandMoreIcon className={iconStyles({ className: accordionChevronStyles })} />
      </summary>
      <div className={cn(accordionContentStyles, contentClassName)}>{children}</div>
    </details>
  ),
);

Accordion.displayName = 'Accordion';
