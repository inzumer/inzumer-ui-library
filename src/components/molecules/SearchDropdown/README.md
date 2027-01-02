# SearchDropdown

A `Dropdown` for long lists. Opening it turns the field into a search, and typing filters the options
without looking at accents or case. For five options or fewer, use `Dropdown`.

## Usage

```tsx
import { SearchDropdown } from '@inzumer/ui-library';

<SearchDropdown
  id="profile-select-country"
  label="Country"
  options={countries}
  value={country}
  onChange={setCountry}
  searchPlaceholder="Type to search"
  emptyText="We couldn't find that country"
/>;
```

## Props

- `label`, `options` (`{ value, label, track? }[]`), `value` and `onChange(value)` — controlled, same
  contract as `Dropdown`
- `searchPlaceholder` — shown in the field while the list is open and nothing is typed
- `emptyText` — announced when no option matches
- `placeholder` — shown while closed and `value` matches no option; without it an unknown value shows
  the first option
- `hint` / `error` — `error` wins
- `inputSize` (`sm` | `md` | `lg`), `rounded`, `disabled`, `required` (sets `aria-required`)
- `id` — the field's id (and test id); the list and options derive theirs from it
- `data-track` — the field's name for GTM; `options[].track` names each option
- `name` — submits the value with a surrounding `<form>` through a hidden input

## Notes

- WAI-ARIA "editable combobox with list autocomplete": focus stays on the field and the active option
  is announced with `aria-activedescendant`.
- Tapping the field again closes the list, and so does a tap outside. While there is text typed, a tap
  on the field only moves the text cursor, so the search can be corrected.
- Keyboard: arrows and Enter to open and pick, Escape to close only the list (not the sheet around
  it). Leaving without picking keeps the previous option.
- The text cursor only shows while the list is open: after picking, the field keeps the focus and its
  ring, without a blinking cursor.
- The panel scrolls into view when it opens and when the phone keyboard changes the visible area.
- The list fades and slides when it opens and closes, like the one of `Dropdown`.
