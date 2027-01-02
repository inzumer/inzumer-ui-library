# PieChart

How a whole is divided. A part with `parts` opens and shows how it is divided in turn.

## Usage

```tsx
import { PieChart } from '@inzumer/ui-library';

<PieChart
  label="Total spending"
  backLabel="Back"
  colors={['#5f2525', '#f4a4a1']}
  items={[
    {
      id: 'education',
      label: 'Education',
      value: 690,
      parts: [
        { id: 'primary', label: 'Primary', value: 400 },
        { id: 'secondary', label: 'Secondary', value: 290 },
      ],
    },
    { id: 'health', label: 'Health', value: 330 },
  ]}
/>;
```

## Props

- `items` — `{ id, label, value, color?, parts?, buttonId?, track? }[]`; `parts` can have their own
- `label` — name of the whole, shown with its total
- `colors` — of the first and the last slice; the ones between are mixed. An item with its own `color`,
  such as a gray for "No data", stays out of the mix
- `backLabel`, `backId`, `backTrack` — the button that goes back
- `formatValue`, `formatShare` — how a number and a share from 0 to 1 are written
- `path`, `onPathChange` — ids of the open parts, to keep them in the URL

## Notes

- Up to six parts when you can. Put the smallest ones inside an "Other" that opens.
- The `parts` of an item must add up to its `value`.
- Values of zero or less are left out. To compare similar parts use `BarChart`.
