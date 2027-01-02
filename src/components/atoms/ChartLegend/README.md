# ChartLegend

The names, colors and shapes of a chart. The charts use it on their own; use it directly only for your
own drawings.

## Usage

```tsx
import { ChartLegend } from '@inzumer/ui-library';

<ChartLegend items={[{ id: 'in', label: 'Income', color: 'green', value: '2,360' }]} />;
```

## Props

- `items` — `{ id, label, color, value?, shape? }[]`
- `shape` — `square` (default), `circle`, `diamond`, `ring`, `frame` or `line`, so color is never the only sign
- `heading` — bold text before the items
