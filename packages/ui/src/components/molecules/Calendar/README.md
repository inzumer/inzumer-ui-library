# Calendar

A calendar to place directly on a page, with days, months and years. It can paint named periods,
like the stages of a pregnancy. For a form field use
`Input type="calendar"`, which already has it inside.

## Usage

Dates are `YYYY-MM-DD`.

```tsx
import { Calendar } from '@inzumer/ui-library';

<Calendar
  id="cycle-calendar"
  aria-label="Calendario"
  locale="es"
  value={date}
  onSelect={setDate}
  periods={[
    { from: '2026-12-03', to: '2026-12-07', label: 'Período', tone: 'error' },
    { from: '2026-12-14', to: '2026-12-19', label: 'Días fértiles', tone: 'success' },
  ]}
/>;
```

## Props

- `periods`: ranges with `from`, `to` (both included) and `label`. The color is a `tone` (`primary`,
  `info`, `success`, `warning`, `error`; `info` by default) or any CSS `color`, which wins
- `value` / `onSelect`: the picked day; `onSelect` gets an empty text when it is cleared
- `min` / `max`: dates outside them can't be picked
- `clearable`: shows the clear button when there is a picked day
- `startView`: `years` starts on the list of years when nothing is picked
- `locale`, `weekStartsOn`, `labels`, `rounded`: same as `Input type="calendar"`
- `focusOnMount`: moves the focus to the current day, for calendars that open in a panel
- `buttonIds` / `buttonTracks`: `previous`, `next`, `title`, `today` and `clear`. Days have a test
  id (`<id>-day-2026-12-22`) and never a tracking name, because a date can be personal data

## Notes

- A period never depends on its color alone: its name and dates are listed below the month, and
  screen readers hear the name on each of its days.
- The color is mixed with the background, so day numbers stay readable in light and dark mode.
- When two periods share a day, the last one of the list is painted; both are listed and read.
- Only the real start and end of a period are rounded, so a period that continues in another week
  or month shows a straight edge.
