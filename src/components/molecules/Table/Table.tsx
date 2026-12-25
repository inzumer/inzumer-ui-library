import { cn } from '@utils';
import {
  forwardRef,
  type HTMLAttributes,
  type ReactNode,
  type TableHTMLAttributes,
  type TdHTMLAttributes,
  type ThHTMLAttributes,
} from 'react';
import {
  tableCaptionStyles,
  tableCellStyles,
  tableContainerStyles,
  tableHeadStyles,
  tableRowStyles,
  tableStyles,
  type TableCellStyleProps,
} from './Table.styles';

export type TableProps = TableHTMLAttributes<HTMLTableElement> & {
  caption?: ReactNode;
  captionHidden?: boolean;
  containerClassName?: string;
};

export const Table = forwardRef<HTMLTableElement, TableProps>(
  ({ caption, captionHidden = false, containerClassName, className, children, ...props }, ref) => (
    <div className={cn(tableContainerStyles, containerClassName)}>
      <table ref={ref} className={cn(tableStyles, className)} {...props}>
        {caption && (
          <caption className={tableCaptionStyles({ hidden: captionHidden })}>{caption}</caption>
        )}
        {children}
      </table>
    </div>
  ),
);
Table.displayName = 'Table';

export const TableHead = forwardRef<
  HTMLTableSectionElement,
  HTMLAttributes<HTMLTableSectionElement>
>(({ className, ...props }, ref) => (
  <thead ref={ref} className={cn(tableHeadStyles, className)} {...props} />
));
TableHead.displayName = 'TableHead';

export const TableBody = forwardRef<
  HTMLTableSectionElement,
  HTMLAttributes<HTMLTableSectionElement>
>((props, ref) => <tbody ref={ref} {...props} />);
TableBody.displayName = 'TableBody';

export const TableRow = forwardRef<HTMLTableRowElement, HTMLAttributes<HTMLTableRowElement>>(
  ({ className, ...props }, ref) => (
    <tr ref={ref} className={cn(tableRowStyles, className)} {...props} />
  ),
);
TableRow.displayName = 'TableRow';

type CellAlign = TableCellStyleProps;

export type TableHeaderCellProps = Omit<ThHTMLAttributes<HTMLTableCellElement>, 'align'> &
  CellAlign;

export const TableHeaderCell = forwardRef<HTMLTableCellElement, TableHeaderCellProps>(
  ({ align, scope = 'col', className, ...props }, ref) => (
    <th ref={ref} scope={scope} className={tableCellStyles({ align, className })} {...props} />
  ),
);
TableHeaderCell.displayName = 'TableHeaderCell';

export type TableCellProps = Omit<TdHTMLAttributes<HTMLTableCellElement>, 'align'> & CellAlign;

export const TableCell = forwardRef<HTMLTableCellElement, TableCellProps>(
  ({ align, className, ...props }, ref) => (
    <td ref={ref} className={tableCellStyles({ align, className })} {...props} />
  ),
);
TableCell.displayName = 'TableCell';
