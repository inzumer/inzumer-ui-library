# Figure

The frame of a chart: title, unit, summary, notes, source and a button that shows the same data as a
table.

## Usage

```tsx
import { BarChart, Figure } from '@inzumer/ui-library';

<Figure
  title="Figure 1. Spending by area. 2025"
  unit="Millions of pesos"
  summary="Three of every 10 pesos go to education."
  notes={[{ label: 'Source:', content: 'Ministry of Finance.' }]}
  table={{
    columns: ['Area', 'Amount'],
    rows: [['Education', '690']],
    showLabel: 'See table',
    hideLabel: 'Hide table',
  }}
>
  <BarChart
    label="Spending by area"
    items={[{ id: 'education', label: 'Education', value: 690 }]}
  />
</Figure>;
```

## Props

- `title`, `titleAs` — the title, which names the figure, and its heading level (`h3`)
- `unit`, `summary` — unit of the numbers and what the chart says
- `notes` — `{ label, content }[]`, below the chart
- `table` — `{ columns, rows, showLabel, hideLabel }`; the first cell of each row names it
- `tableButtonId`, `tableButtonTrack` — id and tracking name of the button
- `border`, `elevation`, `radius`, `background` — its frame, see Theming

## Notes

- Always give a `table`: it is how everyone reaches the exact numbers.
