# Stat

One key number with its unit and its change.

## Usage

```tsx
import { Stat } from '@inzumer/ui-library';

<Stat label="Income in 2025" value="$2,360" unit="millions" detail="+8.3% from 2024" />;
```

## Props

- `label`, `value` — what it is and the number, already formatted
- `unit`, `detail` — optional lines below
- `border`, `elevation`, `radius`, `background` — its frame, see Theming

## Notes

- Write the change in words with its sign: a color alone does not say if it is good.
