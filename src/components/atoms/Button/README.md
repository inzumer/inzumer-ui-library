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
- `edge`: `start` | `end`, for a `ghost` button at the side of a row or a screen: its text lines up with
  the content around it instead of its invisible background
- `rounded`: fully rounded corners
- `fullWidth`: stretches to the width of its container
- `disabled`: dims the button and blocks every interaction
- `loading`: disabled, `aria-busy` and pulsing, with the same icon and text
- Accepts every native `<button>` attribute (`type`, `form`, ...) and forwards its ref
  to the underlying `HTMLButtonElement`

`buttonStyles` is also exported to style any other element with the same props. It does not read the
native `disabled` attribute, so pass `disabled` to it too:

```tsx
import { buttonStyles } from '@inzumer/ui-library';

<a className={buttonStyles({ variant: 'primary', size: 'lg' })} href="/">
  Home
</a>;
```
