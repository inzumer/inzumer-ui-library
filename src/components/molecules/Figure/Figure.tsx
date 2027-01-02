import type { SurfaceProps } from '@utils';
import { forwardRef, useId, useState, type HTMLAttributes, type ReactNode } from 'react';
import { Button } from '@components/atoms/Button';
import { RichText } from '@components/atoms/RichText';
import {
  figureButtonStyles,
  figureContentStyles,
  figureNotesStyles,
  figureStyles,
  figureSummaryStyles,
  figureTableStyles,
  figureUnitStyles,
} from './Figure.styles';
import { FigureDataTable, type FigureTable } from './FigureDataTable';

export type { FigureTable } from './FigureDataTable';

export interface FigureNote {
  label: ReactNode;
  content: ReactNode;
}

export type FigureProps = Omit<HTMLAttributes<HTMLElement>, 'title'> &
  SurfaceProps & {
    title: ReactNode;
    titleAs?: 'h2' | 'h3' | 'h4' | 'h5' | 'h6';
    unit?: ReactNode;
    summary?: ReactNode;
    notes?: readonly FigureNote[];
    table?: FigureTable;
    tableButtonId?: string;
    tableButtonTrack?: string;
  };

export const Figure = forwardRef<HTMLElement, FigureProps>(
  (
    {
      title,
      titleAs = 'h3',
      unit,
      summary,
      notes,
      table,
      tableButtonId,
      tableButtonTrack,
      border,
      elevation,
      radius,
      background,
      className,
      children,
      ...props
    },
    ref,
  ) => {
    const titleId = useId();
    const tableId = useId();
    const [open, setOpen] = useState(false);

    return (
      <figure
        ref={ref}
        aria-labelledby={titleId}
        className={figureStyles({ border, elevation, radius, background, className })}
        {...props}
      >
        <figcaption>
          <RichText as={titleAs} id={titleId} variant="s1" bold>
            {title}
          </RichText>
          {unit && (
            <RichText variant="p3" className={figureUnitStyles}>
              {unit}
            </RichText>
          )}
          {summary && <RichText className={figureSummaryStyles}>{summary}</RichText>}
        </figcaption>
        <div className={figureContentStyles}>{children}</div>
        {notes && (
          <div className={figureNotesStyles}>
            {notes.map(({ label, content }, index) => (
              <RichText key={index} variant="p3" className="text-inherit">
                <b>{label}</b> {content}
              </RichText>
            ))}
          </div>
        )}
        {table && (
          <Button
            id={tableButtonId}
            data-track={tableButtonTrack}
            type="button"
            size="lg"
            rounded
            aria-expanded={open}
            aria-controls={open ? tableId : undefined}
            className={figureButtonStyles}
            onClick={() => setOpen(!open)}
          >
            {open ? table.hideLabel : table.showLabel}
          </Button>
        )}
        {table && open && (
          <div id={tableId} className={figureTableStyles}>
            <FigureDataTable title={title} table={table} />
          </div>
        )}
      </figure>
    );
  },
);

Figure.displayName = 'Figure';
