# Textarea

Multi-line text entry with the same label, hint and error contract (and look) as `Input` — use it
for notes, descriptions or lists typed one item per line.

## Usage

```tsx
import { Textarea } from '@inzumer/ui-library';

<Textarea label="Prices" hint="One price per line." rows={6} maxLength={500} />;
```

## Character limit

`maxLength` stops the typing at that number of characters and shows a counter (`120/500`) under the
field. Screen readers hear it with the field, and again while 20 characters or fewer are left.
`showCount={false}` keeps the limit without the counter. Without `maxLength` there is no limit.

## Variants

- `rows`: height in lines, `2` by default; it can be dragged taller unless `resize` is `none`
- `state`: `default` | `error` — set automatically to `'error'` whenever `error` is passed
- `inputSize`: `sm` | `md` | `lg` (text size and minimum height)
- `rounded`: for forms whose other fields are `rounded`. It only insets the label, the error and the
  counter to align with them: a textarea never gets the pill radius
- `resize`: `vertical` (default) | `none`
- Accepts every native `<textarea>` attribute and forwards its ref
