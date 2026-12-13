# StoreButtons

Official App Store and Google Play badges for download buttons, so every project uses the same
artwork and follows the brand rules of Apple and Google. The badges ship as files in
`@inzumer/ui-library/badges/` (`app-store-{es,en}.svg`, `google-play-{es,en}.webp`): the project
imports them so its bundler serves them as cacheable assets instead of inlining them in every page.

## Usage

```tsx
import { StoreButtons } from '@inzumer/ui-library';
import appStore from '@inzumer/ui-library/badges/app-store-es.svg';
import googlePlay from '@inzumer/ui-library/badges/google-play-es.webp';

<StoreButtons
  label="Descargar Notedoc"
  badges={{ appStore, googlePlay }}
  locale="es"
  soon="Muy pronto en las tiendas"
  stores={[
    { store: 'appStore', id: 'cta-app-store', track: 'cta-download-hero-appstore' },
    { store: 'googlePlay', href: 'https://play.google.com/store/apps/details?id=app' },
  ]}
/>;
```

## Props

- `label` — accessible name of the group
- `badges` — `{ appStore?, googlePlay? }` with the URL of each badge file (a string or an imported
  image with `src`, as Astro returns). A store without a badge is not rendered
- `stores` — `{ store: 'appStore' | 'googlePlay', href?, id?, track? }[]`; both stores by default.
  A store without `href` is a disabled button (the app is not published yet)
- `locale` — `es` or `en` (default) artwork and alt text
- `soon` — screen-reader description of the disabled buttons
- `layout` — `row` (default, wraps) or `stack`
- `className` — extra classes for the group

## Brand rules

- The artwork is the official badge from Apple and Google, unmodified: no color, border, opacity
  or proportion changes. Both badges render 48 px tall (Apple asks for at least 40 px on screen)
  with their natural width set as `width`/`height` (no layout shift) and a 12 px gap, and the App Store badge always goes first.
- Projects that show the badges credit the trademarks of Apple and Google in their legal notice.

## Accessibility

- The badge's `alt` is the text on the badge, so links and buttons are named by it.
- Disabled buttons keep the badge at full color and get `soon` as their description.
