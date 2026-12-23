# TopBar

Top bar of an app screen (and of the web the apps open in a WebView): an optional back button, the
screen title and an optional icon action on the right. It sticks to the top and adds
`env(safe-area-inset-top)` so it never goes under the notch.

## Usage

```tsx
import { TopBar } from '@inzumer/ui-library';

<TopBar
  title="Security"
  back={{ label: 'Back', href: '/user' }}
  action={{ label: 'Notifications', icon: 'notifications', href: '/notifications' }}
/>;
```

## Props

- `title` — the screen title, rendered with `RichText` as `h1` (change it with `titleAs`)
- `back` — optional `{ label, href?, onClick?, id?, track? }`, drawn with the `arrow-back` icon
- `action` — optional `{ label, icon, href?, onClick?, id?, track? }`
- With `href` the buttons are links, otherwise buttons. `label` is their accessible name

## Notes

- Icon buttons have a 44px touch target.
- A long title, or one with larger text, takes more lines instead of being cut.
- Each `id` also goes to `data-testid`, and each `track` to `data-track` for GTM.
