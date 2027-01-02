# LineChart

One or more series over time. The mouse, a finger or the arrow keys pick a period, and the legend
shows its values.

## Usage

```tsx
import { LineChart } from '@inzumer/ui-library';

<LineChart
  label="Year"
  categories={['2023', '2024', '2025']}
  series={[
    { id: 'in', label: 'Income', color: 'green', values: [2540, 2180, 2360] },
    { id: 'out', label: 'Spending', color: 'crimson', values: [2650, 2120, null] },
  ]}
/>;
```

## Props

- `categories` — names of the horizontal axis, oldest first
- `series` — `{ id, label, color, values }[]`, one value per category; `null` leaves a gap
- `label` — accessible name of the control that picks a category
- `formatValue`, `emptyLabel` — how a number and a missing one are written
- `startAtZero` — the axis starts at zero; if not, say it in a note
- `inputId`, `inputTrack` — id and tracking name of the control

## Notes

- Up to five series. Each one has its own shape, so color is never the only sign.
- Never two scales in the same chart: use two charts.
