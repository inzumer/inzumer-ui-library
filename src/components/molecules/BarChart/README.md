# BarChart

A list of bars that start at zero, each with its name and its value.

## Usage

```tsx
import { BarChart } from '@inzumer/ui-library';

<BarChart
  label="Spending per person"
  reference={{ label: 'Whole country', value: 1640 }}
  items={[
    { id: 'north', label: 'North', value: 2310 },
    { id: 'here', label: 'Here', value: 1848, highlighted: true, color: 'crimson' },
  ]}
/>;
```

## Props

- `items` — `{ id, label, value, color?, highlighted? }[]`; `null` has no data
- `label` — accessible name of the list
- `color` — of every bar without its own
- `formatValue`, `emptyLabel` — how a number and a missing one are written
- `reference` — `{ label, value }`, a mark on every bar

## Notes

- Bars keep the given order. Sort them from largest to smallest, unless they have a natural order.
- For values below zero use `ColumnChart`.
