# Field

The shared layout of the form controls: **label**, the control, and the **error** (or the
**hint**) under it. `Input`, `Textarea`, `Select` and `Dropdown` are built on it; use it to give
your own control the same look and accessibility.

## Usage

```tsx
import { Field, fieldAria } from '@inzumer/ui-library';

<Field id="slug" label="Address" hint="Lowercase, with dashes" error={error}>
  <MyControl id="slug" {...fieldAria('slug', { hint: 'Lowercase, with dashes', error })} />
</Field>;
```

## Space between fields

`formFieldsStyles` stacks the fields of a form with the same space everywhere (20px). Put it on the
element that holds them, instead of writing a gap in each form:

```tsx
import { Dropdown, formFieldsStyles, Input } from '@inzumer/ui-library';

<form className={formFieldsStyles}>
  <Dropdown label="Relative" options={relatives} value={relative} onChange={setRelative} />
  <Input label="Name" />
</form>;
```

For fields side by side, add the grid and keep the space: `cn(formFieldsStyles, 'grid grid-cols-2')`.

## Touch target

The label reaches the control with no gap in between, so tapping either one works and together they
pass the 44px of WCAG AAA (2.5.5) without a taller field.

## Props

- `id` — the control's id; the hint and the error get `<id>-hint` and `<id>-error`
- `label`, `hint`, `error` — the error replaces the hint and is announced (`role="alert"`)
- `labelId` — id of the `<label>`, for controls named with `aria-labelledby` (a combobox button,
  for example)
- `counter` — `{ text, announced }`, shown at the end of the line under the control (`Textarea` uses it
  for its characters); its id is `<id>-counter` and `announced` makes screen readers read each change
- `fieldAria(id, { hint, error, counter })` — the `aria-describedby` / `aria-invalid` for the control
