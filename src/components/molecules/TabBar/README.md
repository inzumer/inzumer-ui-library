# TabBar

Bottom navigation for the apps (and the web they open in a WebView): tabs with icon and name in a
floating pill pinned to the bottom edge, with an optional main action in its own circle beside it,
like "Add". Use it for the
three to five top-level sections of an app; for a site header use `Navbar`.

## Usage

```tsx
import { TabBar } from '@inzumer/ui-library';

<TabBar
  label="Main"
  items={[
    { href: '/', label: 'Home', icon: 'home', currentIcon: 'home-filled', current: true },
    { href: '/history', label: 'History', icon: 'history' },
    {
      href: '/notifications',
      label: 'Notifications',
      icon: 'notifications',
      currentIcon: 'notifications-filled',
    },
    { href: '/user', label: 'Account', icon: 'person', currentIcon: 'person-filled' },
  ]}
  action={{ label: 'Add a record', icon: 'add', onClick: openSheet }}
/>;
```

## Props

- `label` — accessible name of the `<nav>`
- `items` — `{ href, label, icon, currentIcon?, current?, id?, track? }[]`. Each tab shows its icon
  with `label` under it (truncated when it does not fit). `current` sets `aria-current="page"`, the
  link color on icon and label, and `currentIcon` (usually the filled variant) when given. There is no
  hover state: the apps are touch first
- `action` — optional `{ label, icon, onClick?, href?, id?, track? }`, a primary circle on the right
  of the pill. With `href` it is a link, otherwise a button; `label` is its accessible name

## Notes

- Tabs are 56px high and at least 56px wide, and the action is a 56px circle, above the 44px touch
  target of the apps.
- The pill and the action float with a lavender-tinted shadow (built from `--color-primary-*`) so
  they read above the page.
- The pill fills the width between 5% side margins (up to 768px) with the tabs spread across it.
- The bar is `fixed` at the bottom and adds `env(safe-area-inset-bottom)`. Leave room under the page
  content (about `6rem` plus the safe area) so the last element is not covered.
- Each `id` also goes to `data-testid`, and each `track` to `data-track` for GTM.
- Labels come from the consumer, so each project translates them.
