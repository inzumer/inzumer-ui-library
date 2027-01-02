import type { ReactNode } from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeaderCell,
  TableRow,
} from '@components/molecules/Table';

export interface FigureTable {
  columns: readonly ReactNode[];
  rows: readonly (readonly ReactNode[])[];
  showLabel: string;
  hideLabel: string;
}

export interface FigureDataTableProps {
  title: ReactNode;
  table: FigureTable;
}

const alignOf = (index: number) => (index === 0 ? 'start' : 'end');

export const FigureDataTable = ({ title, table }: FigureDataTableProps) => (
  <Table caption={title} captionHidden className="min-w-0">
    <TableHead>
      <TableRow>
        {table.columns.map((column, index) => (
          <TableHeaderCell key={index} align={alignOf(index)}>
            {column}
          </TableHeaderCell>
        ))}
      </TableRow>
    </TableHead>
    <TableBody>
      {table.rows.map(([name, ...cells], row) => (
        <TableRow key={row}>
          <TableHeaderCell scope="row">{name}</TableHeaderCell>
          {cells.map((cell, index) => (
            <TableCell key={index} align="end">
              {cell}
            </TableCell>
          ))}
        </TableRow>
      ))}
    </TableBody>
  </Table>
);
