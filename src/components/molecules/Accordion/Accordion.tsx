import { cn, idAttributes } from '@utils';
import { forwardRef, type DetailsHTMLAttributes, type ReactNode } from 'react';
import { iconStyles } from '@components/atoms/Icon/Icon.styles';
import { ExpandMoreIcon } from '@components/atoms/Icons';
import {
  accordionChevronStyles,
  accordionContentStyles,
  accordionStyles,
  accordionSummaryStyles,
} from './Accordion.styles';

export type AccordionProps = Omit<DetailsHTMLAttributes<HTMLDetailsElement>, 'title'> & {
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
      className,
      children,
      ...props
    },
    ref,
  ) => (
    <details ref={ref} className={cn(accordionStyles, className)} {...props}>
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
