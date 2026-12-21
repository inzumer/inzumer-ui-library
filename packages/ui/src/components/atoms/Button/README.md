# Button

The primary interactive trigger for actions — submit a form, open a dialog, confirm/cancel,
navigate a step. If it causes something to happen when clicked, it's a `Button`.

## Usage

```tsx
import { Button } from '@inzumer/ui-library';

<Button variant="primary" onClick={handleSave}>
  Save
</Button>;
```

## Variants

- `variant`: `primary` (default) | `secondary` | `ghost` | `destructive`
- `size`: `sm` | `md` | `lg` | `icon`
- `fullWidth`: stretches to the width of its container
- Accepts every native `<button>` attribute (`disabled`, `type`, `form`, ...) and forwards its ref
  to the underlying `HTMLButtonElement`

`buttonStyles` is also exported to style any other element with the same variants:

```tsx
import { buttonStyles } from '@inzumer/ui-library';

<a className={buttonStyles({ variant: 'primary', size: 'lg' })} href="/">
  Home
</a>;
```
