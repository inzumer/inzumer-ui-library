# ColumnChart

One value per period, above or below zero.

## Usage

```tsx
import { ColumnChart } from '@inzumer/ui-library';

<ColumnChart
  label="Result by year"
  color="green"
  negativeColor="crimson"
  positiveLabel="Surplus"
  negativeLabel="Deficit"
  items={[
    { id: '2024', label: '2024', value: 60 },
    { id: '2025', label: '2025', value: -50 },
  ]}
/>;
```

## Props

- `items` — `{ id, label, value }[]`, oldest first; `null` has no data
- `label` — accessible name of the list
- `color`, `negativeColor` — over and below zero
- `positiveLabel`, `negativeLabel` — their names, in the legend
- `formatValue`, `emptyLabel` — how a number and a missing one are written

## Notes

- Up to 12 columns with short numbers. For more, use `LineChart`.
