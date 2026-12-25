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
    { from: '2026-12-12', to: '2026-12-18', label: 'Días fértiles', tone: 'success' },
    { from: '2026-12-17', to: '2026-12-17', label: 'Ovulación', tone: 'primary', variant: 'dot' },
    {
      from: '2026-12-03',
      to: '2026-12-07',
      label: 'Período',
      color: '#ff8a7d',
      textColor: '#1e1b39',
      variant: 'solid',
    },
  ]}
/>;
```

## Props

- `periods`: ranges with `from`, `to` (both included) and `label`. The color is a `tone` (`primary`,
  `info`, `success`, `warning`, `error`; `info` by default) or any CSS `color`, which wins.
  `variant` is how it looks: `soft` (default) mixes the color with the background, `solid` uses it as
  it is, `dashed` is for days that are only expected, and `dot` marks a day over the strip it belongs
  to. `textColor` is the color of its day numbers; with `solid` and `dot`, choose one that contrasts
  with `color` at least 7:1 in light and dark mode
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
- With `soft` and `dashed` the color is mixed with the background, so day numbers stay readable in light
  and dark mode.
- When two periods share a day, the last one of the list is painted; both are listed and read. A `dot`
  keeps the strip below it.
- A strip is rounded at its start and end, and also where a week or the month cuts it.
- The picked day keeps the color of its period and gets a ring. Today has a dot under its number.
- The list is in date order, and shows the year only for periods of a year or more.
