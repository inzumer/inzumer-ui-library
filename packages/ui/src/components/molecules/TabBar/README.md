# TabBar

Bottom navigation for the apps (and the web they open in a WebView): icon tabs in a floating pill
pinned to the bottom edge, with an optional main action in the middle, like "Add". Use it for the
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
- `items` — `{ href, label, icon, currentIcon?, current?, id?, track? }[]`. Tabs show only the icon;
  `label` is their accessible name. `current` sets `aria-current="page"`, the tinted circle and
  `currentIcon` (usually the filled variant) when given
- `action` — optional `{ label, icon, onClick?, href?, id?, track? }`, a primary circle placed in the
  middle of the items. With `href` it is a link, otherwise a button

## Notes

- Every tab and the action are 48px circles, above the 44px touch target of the apps.
- The pill takes 90% of the screen width (up to 768px) with the tabs spread across it.
- The bar is `fixed` at the bottom and adds `env(safe-area-inset-bottom)`. Leave room under the page
  content (about `6rem` plus the safe area) so the last element is not covered.
- Each `id` also goes to `data-testid`, and each `track` to `data-track` for GTM.
- Labels come from the consumer, so each project translates them.
