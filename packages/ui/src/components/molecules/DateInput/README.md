# DateInput

A date field whose calendar follows the theme. Use it instead of `Input type="date"`, which opens
the browser's or the phone's own calendar. The calendar is already inside: it is the same
`Calendar` component that can be placed directly on a page.

## Usage

It takes the same props as `Input` and calls `onChange` with the same event, so replacing one is
only a matter of changing the component and dropping `type="date"`. Values are `YYYY-MM-DD`.

```tsx
import { DateInput } from '@inzumer/ui-library';

<DateInput
  id="profile-input-birth-date"
  label="Fecha de nacimiento"
  locale="es"
  startView="years"
  max={today}
  value={birthDate}
  onChange={(event) => setBirthDate(event.target.value)}
  labels={{ open: 'Abrir calendario', today: 'Hoy', clear: 'Borrar' }}
/>;
```

## Props

- `min` / `max`: dates outside them can't be picked; the browser also validates what was typed
- `locale`: language of the month and day names (`en` by default)
- `weekStartsOn`: from `0` (Sunday) to `6`; Monday by default
- `startView`: `years` opens an empty field on the list of years, which suits birth dates
- `labels`: texts of the calendar buttons, in English by default
- `periods`: named ranges painted in the calendar, see `Calendar`
- `required`: also hides the clear button
- `label`, `hint`, `error`, `inputSize`, `rounded`: same as `Input`; `rounded` also rounds the days
- `buttonIds` / `buttonTracks`: `open`, `previous`, `next`, `title`, `today` and `clear`. Days have
  a test id (`<id>-day-2026-12-22`) and never a tracking name, because a date can be personal data

## Notes

- The panel is the one of `Dropdown`: same surface, border, shadow and gap with the field. It opens
  centered on the field and only moves sideways to stay inside the screen.
- It keeps a native date input inside: with a mouse the date can still be typed, and forms,
  autofill and validation work as usual. On touch screens the whole field opens the calendar.
- Keyboard: Space, F4 or Alt+Down open it from the field. Arrows move by day, Home/End by week and
  Page Up/Down by month; Enter picks and Escape closes without closing the sheet or modal around it.
- The title switches to the years, then the months, then the days.
