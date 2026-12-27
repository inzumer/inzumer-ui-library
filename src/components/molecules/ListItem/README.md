# ListItem

A row of a list or a menu: an optional icon in a tinted circle, a title, an optional subtitle and a
chevron when the row opens something. Use it for settings menus, records and pickers.

## Usage

```tsx
import { ListItem } from '@inzumer/ui-library';

<ul className="flex flex-col gap-2">
  <li>
    <ListItem title="Security" subtitle="Password and passkeys" icon="lock" href="/user/security" />
  </li>
</ul>;
```

## Props

- `title`, `subtitle?`
- `icon?` — an `IconName` drawn in a tinted circle; `leading?` replaces it with any node (an avatar)
- `href?` renders a link, `onClick?` a button, neither a static row
- `trailing?` — replaces the chevron (a badge, a switch, a value)
- `trailingAlign?` — `title` by default; `center` centers it in the row, for a radio
- `border`, `elevation`, `radius`, `background` — the frame of the row, none by default, see Theming
- `id?` and `track?` — `id` + `data-testid`, and `data-track` for GTM

## Notes

- Rows are at least 64px tall, above the 44px touch target.
- With a subtitle, the icon circle starts at the height of the title, never above it, and the trailing
  content sits on the first line of the title, however long the texts are, unless `trailingAlign` is
  `center`.
- With `radius="none"` the focus ring is drawn inside, so a `Card` does not cut it.
- The chevron has the color of the icon.
- With only a title, the row is centered.
