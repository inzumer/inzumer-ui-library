# Navbar

Top navigation of a site: the brand on the start side, the links aligned to a side or centered, and
actions (language, account, theme) on the end side. The current page is marked with
`aria-current="page"`. On narrow screens the links scroll sideways, or collapse into a hamburger menu with `menu`.

## Usage

```tsx
import { Navbar } from '@inzumer/ui-library';

<Navbar
  brand={<a href="/">Milimon</a>}
  align="end"
  links={[
    { href: '/es/learn', label: 'Aprender', current: true },
    { href: '/es/recipes', label: 'Recetas' },
    { href: '/es/blog', label: 'Blog' },
  ]}
  actions={<LanguageSwitcher />}
/>;
```

## Props

- `brand` — logo or name, on the start side
- `links` — `href`, `label` and `current`, plus `id` (test id) and `track` (`data-track` for GTM).
  An entry with `items` instead of `href` is a group: on wide screens a button (with its own `id`
  and `track`) opens a panel with those links below it, closed by Escape, a click outside or a
  chosen link; in the small-screen menu the group label heads its links
- `align` — `start` (next to the brand), `center` or `end` (default)
- `actions` — nodes on the end side
- `label` — name of the navigation ("Main" by default)
- `links[].id` — stable id (and `data-testid`) for each link, in the menu the same
  link gets `<id>-menu`
- `menu` — `{ label, closeLabel, title?, id?, track?, closeTrack?, linkTrack?, className? }`: on screens below `md` the links and the
  actions hide and a hamburger button (named `label`, id `id`) opens them in a full-screen `Drawer`
  (restyle it with `className`). Without `menu`, the links scroll sideways
- `links[].track`, `menu.track`, `menu.closeTrack` — `data-track` names for GTM; in the menu a link
  keeps its `track` unless `menu.linkTrack(track)` maps it (`home.nav…` → `home.menu…`)
- `menuContent` — nodes under the links in the menu, e.g. a `Language` selector

## Styles

- Links, the "more" button, its panel and the menu button share one hover: the lightest primary
  (`primary-50`) behind `primary-800` text (`primary-950` and `primary-100` in dark), so the hover
  stands out from the page surface and keeps AA contrast.
