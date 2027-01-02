# Dropdown

A select whose option list follows the theme. Use it instead of `Select` when the list has to look
the same on every device (a native `<select>` opens the platform picker, which ignores the theme).

## Usage

```tsx
import { Dropdown } from '@inzumer/ui-library';

<Dropdown
  id="settings-select-currency"
  label="Currency"
  options={[
    { value: 'ARS', label: 'ARS — Argentine peso' },
    { value: 'USD', label: 'USD — US dollar' },
  ]}
  value={currency}
  onChange={setCurrency}
/>;
```

## Props

- `label`, `options` (`{ value, label }[]`), `value` and `onChange(value)` — controlled
- `hint` / `error` — same contract as `Input` and `Select`; `error` wins
- `placeholder` — shown (in the placeholder color) while `value` matches no option; without it an
  unknown value shows the first option
- `required` — sets `aria-required`; validate it on submit and pass `error` (a hidden input is not
  checked by the browser)
- `inputSize` (`sm` | `md` | `lg`), `rounded`, `disabled`
- `id` — the trigger's id (and test id); the list and options derive theirs from it
- `data-track` — the trigger's name for GTM; `options[].track` names each option
- `name` — submits the value with a surrounding `<form>` through a hidden input

## Notes

- WAI-ARIA "select-only combobox": focus stays on the trigger and the active option is announced
  with `aria-activedescendant`.
- Tapping the field again closes the list, and so does a tap outside. Escape closes only the list, not
  the sheet around it.
- Keyboard: arrows, Home/End, Enter/Space to open and pick, Escape or Tab to close, and a letter
  jumps to the next option starting with it.
- Short lists only (no search). With more than five options, use `SearchDropdown`.
- The list fades and slides when it opens and closes, 200 ms, and appears at once with reduced motion.
