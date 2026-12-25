# Input

A text field with its label, hint, and error states built in — use it for any single-line text
entry instead of assembling `<label>` + `<input>` + helper text by hand each time.

## Usage

```tsx
import { Input } from '@inzumer/ui-library';

<Input label="Email" type="email" placeholder="you@example.com" hint="We'll never share this." />;
```

`Input` forwards native input types such as `date`, `email`, `number`, `password`, `search`, `tel`,
`time`, and `url`. Try the corresponding stories in Storybook to interact with each browser control.

## Calendar

`type="calendar"` is a date field that opens a themed calendar, the `Calendar` component, instead of
the browser's or the phone's own one. Values are `YYYY-MM-DD` and `onChange` gets the usual event.

```tsx
<Input
  type="calendar"
  id="profile-input-birth-date"
  label="Fecha de nacimiento"
  locale="es"
  startView="years"
  max={today}
  value={birthDate}
  onChange={(event) => setBirthDate(event.target.value)}
  labels={{ open: 'Abrir calendario', today: 'Hoy', clear: 'Borrar' }}
/>
```

### Calendar props

- `min` / `max`: dates outside them can't be picked; the browser also validates what was typed
- `locale`: language of the month and day names (`en` by default)
- `weekStartsOn`: from `0` (Sunday) to `6`; Monday by default
- `startView`: `years` opens an empty field on the list of years, which suits birth dates
- `labels`: texts of the calendar buttons, in English by default
- `periods`: named ranges painted in the calendar, see `Calendar`
- `required`: also hides the clear button
- `rounded`: also rounds the days
- `buttonIds` / `buttonTracks`: `open`, `previous`, `next`, `title`, `today` and `clear`. Days have
  a test id (`<id>-day-2026-12-22`) and never a tracking name, because a date can be personal data

### Calendar notes

- The panel is the one of `Dropdown`: same surface, border, shadow and gap with the field. It opens
  centered on the field and only moves sideways to stay inside the screen.
- It fades and slides in, and scrolls smoothly into view; with `prefers-reduced-motion` both happen at
  once. Its space is reserved from the first opening, so the page does not jump when it closes, and
  the panel keeps its size while the calendar downloads.
- It keeps a native date input inside: with a mouse the date can still be typed, and forms,
  autofill and validation work as usual. On touch screens the whole field opens the calendar.
- Tapping the field or its button again closes the calendar, and so does a tap outside.
- Keyboard: Space, F4 or Alt+Down open it from the field. Arrows move by day, Home/End by week and
  Page Up/Down by month; Enter picks and Escape closes without closing the sheet or modal around it.
- The title switches to the years, then the months, then the days.
- The calendar is downloaded apart, when a field of this type appears, so other inputs never carry
  it. If the download fails, the button opens the browser's own picker.

## Variants

- `state`: `default` | `error` — set automatically to `'error'` whenever the `error` prop is passed
- `inputSize`: `sm` | `md` | `lg`
- `rounded`: set to `true` for a full pill radius; the label is inset to align with the control
- `label`, `hint`, `error` are all optional. Passing `error` sets `aria-invalid` and hides `hint` —
  only one helper message shows at a time.
- Accepts every native `<input>` attribute and forwards its ref to the underlying
  `HTMLInputElement`

## Notes

- The label is a real `<label htmlFor>` (auto-generated `id` via `useId()` if you don't pass one),
  so clicking it focuses the field — don't wrap `Input` in your own `<label>`.
