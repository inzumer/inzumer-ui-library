# @inzumer/ui-library

## 6.22.0

### Minor Changes

- 4b11e28: Add charts for dashboards: `Figure` (title, unit, notes, source and a table with the same data), `Stat`, `BarChart`, `ColumnChart`, `LineChart` and `PieChart`, whose parts open to show how they are divided, plus their `ChartLegend` and `chartScale`. They add no dependencies.

## 6.21.3

### Patch Changes

- 0b80c09: The options of `Dropdown`, `SearchDropdown` and `EmailInput` leave less space before the scrollbar.
- 562eca1: The lists of `Dropdown`, `SearchDropdown` and `EmailInput` fade and slide when they open and close, in 200 ms. With reduced motion they appear at once.

## 6.21.2

### Patch Changes

- 7bf6775: Scrolling areas use a thin scrollbar with the colors of the theme instead of the one of the browser: the lists of `Dropdown`, `SearchDropdown` and `EmailInput`, and `Calendar`, `Modal`, `BottomSheet`, `Drawer`, `Table`, `Textarea`, `Navbar` and `Marquee`. The bar reads `--input-border`.

## 6.21.1

### Patch Changes

- 95b9473: The `pediatrics` icon is now a baby's face.

## 6.21.0

### Minor Changes

- e19f9aa: `--carousel-buttons-color` changes the color of the side chevrons of `Carousel`.

### Patch Changes

- e19f9aa: The chevron of `ListItem` goes back to its secondary color.

## 6.20.0

### Minor Changes

- 24f10d6: `Carousel` no longer cuts the shadows of its cards above and below. On the sides, the new `--carousel-bleed` variable lets the cards scroll to the edge of the screen with their whole shadow. `--carousel-gap` changes the space between them.
- ded7bdd: `ListItem` takes `trailingAlign="center"` to center its trailing content in the row, for a radio.
- 2b1c979: The chevron of `ListItem` has the color of its icon, in light and dark.
- 619a77e: `Card`, `ListItem`, `Accordion`, `Table`, `Badge`, `Chip`, `Banner` and `Showcase` take `border`,
  `elevation` and `radius`, and the first four also `background`. Without them nothing changes.
  `surfaceStyles` gives the same classes for your own elements. A shadow in `className` now replaces the
  one of the component.

## 6.19.0

### Minor Changes

- 387cde6: New `SignatureInput`: a signature drawn with the finger, a pen or the mouse, or taken from a photo. The value is a PNG with a transparent background, ready to place over a document.

## 6.18.1

### Patch Changes

- a7fe5e6: The Material icons weigh 15% less, with the same drawing. `Icon`, `ListItem`, `TabBar` and `TopBar` download 1 kB less.

## 6.18.0

### Minor Changes

- cfd1944: Components use the grouped classes of `@inzumer/tokens` 1.4 (`focus-ring`, `rounded-control`, `panel`…), so the classes in the page are shorter and a project changes its corners, shadows, control heights, touch size, focus ring and disabled look with one variable each. Nothing changes in how they look. Every color transition now stops with reduced motion.

  **To update**: `@inzumer/tokens` 1.4 is required. `cn` knows the new classes, so `className` keeps winning.

## 6.17.0

### Minor Changes

- eafc906: Lighter, AAA by default and with the focus on what is highlighted.

  - **Weight**: importing one component costs about half. Source maps are no longer published.
  - **Focus**: `Modal`, `BottomSheet`, `Drawer`, `Stories` and the full screen `Loader` focus the dialog itself, so it is read whole, instead of its first button. `Snackbar` and the `CookieConsent` banner take the focus when they appear and `Snackbar` gives it back when it closes. `Snackbar` never interrupts someone who is typing, closes with Escape and waits while the pointer or the focus is on it. Turn it off with `focusOnOpen={false}`.
  - **Keyboard**: long dialogs scroll with the keyboard, and Escape closes only the top layer.
  - **Any project**: `tailwind.css` for Tailwind 4 with a 16 px root and `styles.css` for projects without Tailwind. Every component and hook has its own import.
  - **New hooks**: `useAnnouncementFocus` and `useScrollableRegion`.
  - **To update**: `@inzumer/tokens` 1.3, `clsx` and `tailwind-merge` are peer dependencies, so each one is downloaded once. `class-variance-authority` is no longer needed. Style props such as `variant` accept `undefined`, not `null`.

## 6.16.1

### Patch Changes

- 9856d9d: `ListItem`: the icon circle starts at the height of the title instead of above it

## 6.16.0

### Minor Changes

- ecce90b: `ListItem`: the icon and the trailing content line up with the first line of the title instead of the middle of the row

## 6.15.0

### Minor Changes

- 7b90b4b: `Calendar`: periods accept `variant` (`soft`, `solid`, `dashed`, `dot`) and `textColor`. Strips are rounded where a week or the month cuts them, the picked day keeps the color of its period, today has a dot under its number, and the list follows the order of the dates.

## 6.14.0

### Minor Changes

- 365d71a: `Textarea`: `maxLength` shows a character counter (`showCount={false}` hides it), it is two lines tall by default (`rows` changes it) and `rounded` no longer gives it the pill radius, it only aligns the label with the other rounded fields. `Field`: new `counter`.

## 6.13.0

### Minor Changes

- 00efaef: `Carousel`: with `buttonsPosition="sides"` the cards fade out on each side that hides more of them, instead of being cut.

## 6.12.1

### Patch Changes

- 805cab0: `Carousel`: the chevrons of `buttonsPosition="sides"` are larger, so they are easier to see.

## 6.12.0

### Minor Changes

- 0d6e1a3: `Carousel`: `buttonsPosition="sides"` puts a chevron over each side of the cards and hides it while there is nothing left to see on that side.

## 6.11.0

### Minor Changes

- 598bbe7: Touch targets of 44px (WCAG AAA) without taller fields: the label reaches its control and also opens the `Dropdown`, and the options and the calendar button are 44px. A long `TopBar` title wraps instead of being cut.

## 6.10.0

### Minor Changes

- c3fbeb3: Every field that opens a panel closes it when it is tapped again: `SearchDropdown` (unless a search is typed), `EmailInput` and the date field of `Input type="calendar"`, as `Dropdown` already did. Escape in `Dropdown` and `EmailInput` closes only the list, not the sheet around it.

### Patch Changes

- 2212192: The error under a field is easier to read: 14px instead of 12px.

## 6.9.0

### Minor Changes

- 2eb0577: Add `formFieldsStyles`, the space between the fields of a form (20px), so apps stop writing their own. `ContactForm` uses it.

### Patch Changes

- 4e5ae4b: Every field label has the same height: a plain `Dropdown` used to sit 4px closer to its label than `Input` and `SearchDropdown`.

## 6.8.0

### Minor Changes

- 818fad1: The calendar of `Input type="calendar"` opens smoothly and keeps its space reserved, so the page no longer jumps. Every dropdown panel sits 8px below its field, `SearchDropdown` hides the text cursor unless it is searching, and `BottomSheet` has rounder corners (24px).

## 6.7.0

### Minor Changes

- 749211d: Add `edge` to `Button`: the text of a ghost button at the start or the end of a row lines up with the content around it.

### Patch Changes

- 97c584e: Keep the cookie consent open handler up to date when `onOpenChange` changes.

## 6.6.0

### Minor Changes

- 16ef2f8: New `Input type="calendar"`: the date field with the themed calendar is now a type of `Input`, and the calendar is only downloaded for it. `DateInput` is deprecated and renders the same field.

## 6.5.0

### Minor Changes

- 0c609f0: Add `GoogleIcon` (`google`), Google's "G" in its four brand colors, for sign-in buttons.
- b8a2e5c: New `Calendar`: the calendar of `DateInput` is now its own component, to place directly on a page. It takes `periods`, date ranges with a name and a color that are painted behind the days and listed below the month. `DateInput` keeps it built in and also accepts `periods`.

## 6.4.0

### Minor Changes

- 06fb2fe: Add `SearchDropdown`, a dropdown for long lists that filters its options while typing. `Dropdown` now applies `rounded`, keeps the text of the active option readable and shows more options before scrolling.

## 6.3.1

### Patch Changes

- 6d9505e: Remove the bottom border of the TopBar so it blends with the screen background.

## 6.3.0

### Minor Changes

- fd41467: Add the Skeleton loading placeholder and increase EmailInput suggestion spacing to 8px.
- 1aa3ea4: Simplify the Button styles into one flat `cn()` call and make `disabled` an explicit prop. `buttonStyles` accepts `disabled`, `loading` and `className`; it no longer reads the native `disabled` or `aria-busy` attributes, so pass them as options when styling another element.

### Patch Changes

- 5c6e738: DateInput: the calendar opens centered on the field, and only moves sideways when it would leave the screen.

## 6.2.0

### Minor Changes

- e631b3d: New `DateInput`: a date field with a themed calendar (days, months and years) that uses the same panel and gap as `Dropdown`. It takes the props of `Input` and keeps its change event, so it replaces `Input type="date"` directly.

## 6.1.1

### Patch Changes

- 3412643: TabBar: the pill uses more of the screen width (8 px side gap), the action sits 8 px from it, and each tab takes an equal share of the pill so the items breathe.

## 6.1.0

### Minor Changes

- b19aa51: TabBar: tabs show their name under the icon with the link color when current (no hover or tinted circle), the action moves to its own circle beside the pill, and both float with a tinted shadow.

## 6.0.0

### Major Changes

- 3022a9e: Remove the Button `asChild` prop so Button always renders a native button element.

### Minor Changes

- 8019c78: Add a full border radius option to Button and simplify its `asChild` implementation.
- 646c33a: Add a themed EmailInput component with an accessible email domain suggestion list.
- 0b59986: Add a configurable hook for suggesting common email domains.
- f771af7: Add a full border radius option to Input, Textarea, and Select.

## 5.3.0

### Minor Changes

- 8f0df7b: feat(modal): `mobileVariant="sheet"` opens the `Modal` as a `BottomSheet` on screens narrower than 768px and keeps it centered on wider ones.

## 5.2.0

### Minor Changes

- ba86e4e: Add `TopBar` and `ListItem` for app screens, and the icons `arrow-back`, `attachment`, `calendar`, `camera`, `consultation`, `event-done`, `id-card`, `radiology`, `schedule`, `visibility` and `visibility-off`.

## 5.1.1

### Patch Changes

- 026696d: `TabBar`: the pill takes 90% of the screen width (up to 768px) and spreads the tabs across it, instead of a narrow centered bar.

## 5.1.0

### Minor Changes

- 9614cf2: New `TabBar` molecule: bottom navigation for the apps, icon tabs in a floating pill pinned above the safe area, with `current` tabs (`aria-current`, tinted circle and an optional filled `currentIcon`), an optional main `action` in the middle, and `id` + `track` on every element. New Material icons for it: `home`, `home-filled`, `history`, `notifications`, `notifications-filled` and `person-filled`.

## 5.0.0

### Major Changes

- 90025d5: `StoreButtons` no longer embeds the badges in base64: they ship as files in `@inzumer/ui-library/badges/` (`app-store-{es,en}.svg`, `google-play-{es,en}.webp`, unmodified) and the new required `badges` prop takes their URLs (a string or an imported image with `src`). Each `<img>` gets its natural `width`/`height` at 48 px tall, so pages stop repeating ~50 KB of inline images per instance and reserve the badge space.

  BREAKING CHANGE: pass `badges={{ appStore, googlePlay }}` with the imported files; a store without a badge is not rendered.

### Minor Changes

- 018a2cf: `Navbar`: links, the "more" button and panel, and the menu button hover with the lightest primary (`primary-50`, text `primary-800`; `primary-950`/`primary-100` in dark) instead of the secondary surface, which barely showed on light pages.

## 4.1.2

### Patch Changes

- 810eb2e: Carousel: the track stays keyboard-focusable in the server render until it can measure, so pages checked before hydration pass `scrollable-region-focusable`.

## 4.1.1

### Patch Changes

- 37d1fa5: Carousel: the track takes keyboard focus while it scrolls, so cards without links or buttons can still be scrolled with the arrow keys.

## 4.1.0

### Minor Changes

- 8d1c6f4: Banner: `decoration` prop for a decorative layer behind the content, hidden from assistive technology.
- f894222: ContactForm: optional `category` selector (for example, who signs up), required when present and added to the mail subject.
- 58d2f85: Navbar: link groups (`items`) that open a panel of links on wide screens and list under their label in the small-screen menu.
- 6ef03de: StoreButtons: official App Store and Google Play badges (es/en) as links, or disabled buttons until the app is published.

## 4.0.0

### Major Changes

- e805302: Removed `Odontogram` and `ToothSurfaces` (with the `./odontogram` and `./tooth-surfaces` subpaths, the FDI helpers and `ODONTOGRAM_LABELS`). They are used by a single app, so they now live in that app's repository.

### Minor Changes

- bfc61b7: Tracking names for Google Tag Manager, separate from ids: every element a component renders by itself takes a `data-track` name next to its id (`closeTrack`, `summaryTrack`, `linkTrack`, `buttonTrack`, `buttonTracks`, `getTrack`, and `track` on `items`, `links`, `options` and `action`). `Dropdown` takes `data-track`. `idAttributes(id, track)` renders it `trackName(page, section, component, action)` builds and validates names like `home.hero.button.descarga-android`, and `trackerFor(path, { routes, locales })` / `pageFromPath` take the page part from the current path with the project's route map (locale prefix, query and dynamic segments never leak). Docs, CLAUDE.md and the new `tracking` agent describe the convention.

### Patch Changes

- c42708e: `Dropdown` drops `aria-haspopup="listbox"`, which a combobox already implies: with it, axe asks to review `aria-controls` on every collapsed dropdown.

## 3.9.0

### Minor Changes

- 38e5ad8: New `ContactForm` organism: library fields that open the visitor's mail app addressed to the team of the chosen reason, with no backend.
- f1eba6f: `CookieConsent`: optional `storage` keeps the answer in a first-party cookie, announces changes with `COOKIE_CONSENT_CHANGE_EVENT` and reopens on `COOKIE_CONSENT_OPEN_EVENT`, so static sites need no wrapper. The banner now shows Reject before Accept with the same variant.
- eafb962: `Dropdown`: `placeholder` while no option is chosen and `required` (`aria-required`). `ContactForm` picks the reason with `Dropdown`, so the list keeps the theme on every device.
- eafb962: Shared focus ring: `focusRingStyles` and `peerFocusRingStyles` (exported) are the one keyboard focus style of `Button`, fields (`Input`, `Select`, `Textarea`, `Dropdown`), `Chip`, `IconLink`, `Language`, `Navbar`, `Carousel`, `Accordion`, `Snackbar`, `Switch` and `Checkbox`. Fields move from an inset ring to the outer ring of buttons. `Textarea` grows up to `max-h-80` and then scrolls.
- a5ca229: `Navbar` accepts `menu` and `menuContent`: below `md` the links and actions collapse into a hamburger button that opens them in a full-screen `Drawer`. The menu button uses the new two-line `menu-two-lines` icon (same height as `menu`).
- 2f6de4c: Icons: new Material ids `add`, `check-circle`, `dentistry`, `document`, `download`, `family`, `fingerprint`, `info`, `lock`, `medication`, `prescription`, `scan-qr`, `shield`, `study` and `warning`. Specialty line icons from Notedoc: `general-practice`, `cardiology`, `pediatrics`, `gynecology`, `urology`, `vaccines` and `allergies`.

## 3.8.0

### Minor Changes

- 9761987: `Language` accepts `href` per option to render links, so it works on static sites without `onChange`; Arrow keys move focus between links and `onChange` is optional.

  The selected option now paints its own background instead of a measured sliding indicator, so it keeps AA contrast before hydration and in contrast checkers.

## 3.7.0

### Minor Changes

- a4d10bc: Carousel: hide the buttons and indicators while every card fits in the track, so the same carousel can become a grid on wide screens without stray controls.

### Patch Changes

- a4d10bc: Carousel: drop `aria-roledescription` and keep the labelled region and slide groups, so pa11y (axe 4.2) no longer reports it.

## 3.6.0

### Minor Changes

- afa5b27: Add `Stories`: full-screen stories with progress bars, tap to go back or forward, hold or a button to pause, arrow keys, reduced-motion support and ids for analytics.

## 3.5.1

### Patch Changes

- 453805d: Odontogram and ToothSurfaces show the keyboard focus ring again: `outline-none` reset the outline style, so the focus outline never painted.

## 3.5.0

### Minor Changes

- 303bcc3: Add the `special` section with `Odontogram` (anatomical map of the permanent teeth in FDI notation, colored by state) and `ToothSurfaces` (the five surfaces of one tooth), with English, Spanish and Italian labels. New subpaths `@inzumer/ui-library/odontogram` and `@inzumer/ui-library/tooth-surfaces`.

## 3.4.0

### Minor Changes

- 8e9a563: Add `Checkbox` atom (controlled, same API as `Switch`) and the `check` icon.
- cd001ed: Add an optional `action` to `Snackbar` (e.g. "Undo"), with its own id for analytics.

### Patch Changes

- 8c3a6c6: Remove code comments; JSDoc stays only on functions, so types and props no longer carry doc comments.

## 3.3.0

### Minor Changes

- 1f73104: Modal, BottomSheet and Drawer: `closeId` gives the built-in close button a stable id, for analytics click triggers.
- e92be61: Ids and test ids everywhere: an id given to `Button`, `Chip`, `Link`, `IconLink` and the form fields is also rendered as `data-testid`, and the elements components render themselves can take one: `Accordion` `summaryId`, `Carousel` `buttonIds.indicator`, and `id` on `Breadcrumbs` items (now rendered), `Language` options, `Navbar` and `SocialLinks` links. New `idAttributes` util and a docs page.

## 3.2.0

### Minor Changes

- d78eb1d: New `github` network icon (`GitHubIcon`), in the same outlined style as the other networks.

## 3.1.0

### Minor Changes

- a8f035d: Carousel: `indicatorStyle="counter"` shows "03 / 10" in one line for long sets. Drawer: `size` (`sm`, `md`, `lg` or `full`) sets how much of the screen it takes.
- 286f9b5: Modal and BottomSheet: the body scrolls on the panel's edge, clear of the rounded corners, and `closeLabel` adds a close button in the top end corner. BottomSheet keeps its title in place, takes up to 80% of the screen by default and accepts `maxHeight="tall"` (90%).
- 52bd647: Ready for the apps' WebViews: `Navbar`, `Drawer`, `BottomSheet`, `Snackbar` and the `CookieConsent` banner clear the notch and the home bar (`env(safe-area-inset-*)`, 0 in browsers); overlays scroll with `overscroll-contain`; `BottomSheet` closes with a swipe down on its handle (new `useSwipeToClose` hook) and scrolls inside up to 90dvh. New docs page: WebView Apps.

## 3.0.1

### Patch Changes

- a92f8fb: Storybook: the Icons section is a gallery of every icon with its id (plus a playground) instead of one story per icon, and the text logo, OpenGraph image and icons follow the inzumer.com wordmark.

## 3.0.0

### Major Changes

- b88b3c9: New `Banner` (subtle, inverse, gradient, aurora and image appearances; photos take a black, white or token-colored veil from the left, right, top, bottom, center or all over) and `Marquee` (with a pause button, reduced motion and the `useMarquee` hook). `Chevron` is gone: use the `chevron-left`, `chevron-right` and `expand-more` icons (`<Icon name="expand-more" />`). New `pause` and `play-arrow` icons, and the icons have their own Storybook section, at the end.
- 8f92c5b: Tailwind CSS 4. The classes use the v4 syntax (`bg-(--surface-primary)`, `outline-hidden`…), so apps need Tailwind 4 (load the tokens preset with `@config` and scan the library with `@source`) and `tailwind-merge` 3 (peer `>=3.0.0`). No vulnerabilities left in the dependencies: Changesets CLI 3, and overrides for the patched versions of `brace-expansion`, `js-yaml`, `nanoid`, `postcss`, `ws`, `uuid` and `esbuild`.

## 2.6.0

### Minor Changes

- 5ae3f0b: `IconLink` drops the `sm` size (36px) so it never goes under the 44px touch target; `IconLink` and `Navbar` skip their transitions with reduced motion. `Navbar` and `SocialLinks` keep their styles in `*.styles.ts` like the other components.
- 0176fc8: Icons in the Google Material Symbols style, cited by kebab-case id: `<Icon name="arrow-forward" />`. Interface icons from Material Symbols (menu, close, search, arrows, share, bookmark, mail, language, person, favorite) and the networks drawn in the same outlined style (pinterest, instagram, linkedin, facebook, x, youtube, tiktok, whatsapp). SVG React components in the current color, with `ICONS` / `ICON_NAMES` and one story per icon under "Icons".
- 9e116d9: - `IconLink`: a round link that only shows an icon, with an accessible label (sizes and `ghost` / `outline` / `solid`).
  - `SocialLinks`: a row of `IconLink` to the brand's networks, for footers, aligned to a side or centered.
  - `Navbar`: brand, links aligned to the start, center or end, and actions; the links scroll sideways on narrow screens.

## 2.5.0

### Minor Changes

- 45e6838: The screen `Loader` blurs the page behind it so the mark and the messages stand out in light mode. Overlays (Modal, BottomSheet, Drawer, screen Loader) use the preset's `bg-surface-overlay` class instead of an arbitrary value: projects that build the library's classes with the `@inzumer/tokens` Tailwind preset need `@inzumer/tokens` 1.2.0 or later.

## 2.4.0

### Minor Changes

- cb159ca: `Loader` gets `messages` (visible texts under the mark, one at random that changes every `messageInterval` ms) and `screen` (full screen over the Modal's backdrop, blocking clicks, scroll and keyboard while waiting). New `useRotatingMessage` hook and `pickRandom` util. Modal, BottomSheet and the screen Loader share one backdrop style. `BottomSheet` is now full width up to 768px, centered.

## 2.3.0

### Minor Changes

- 6baefd0: New `Badge` (a rounded label with optional icon, `size`, `radius`, optional `uppercase`, a `tone` and custom `colors`), `Chip` (a clickable badge that toggles with `pressed`) and `Filter` (a single-choice row of chips that scrolls sideways, fading at the edges with arrow buttons). Tones are the Snackbar's statuses (`info`, `success`, `error`, `warning`) plus `neutral`, soft for pills (light background, strong text; `PILL_TONES`) and solid for the Snackbar (`STATUS_TONES`); `colors` (any CSS color, ideally tokens) win over them. Icons come from each project's own family. `Snackbar` takes its colors from the shared tones (same look), `Showcase` draws its badge with `Badge`, and `Carousel` shares the new `useHorizontalScroll` hook with `Filter`. Entry points `./badge`, `./chip` and `./filter`.

  `useMediaQuery` returns `false` where `matchMedia` doesn't exist (server, some test DOMs) instead of throwing.

## 2.2.1

### Patch Changes

- 14f76ec: Form controls (`Input`, `Textarea`, `Select`, `Dropdown`) draw their focus ring inside the border, so scroll containers such as the `Modal` body no longer clip it on the sides; the `Modal` body also leaves room for the focus ring of other controls.
- 837e02d: Depends on `@inzumer/tokens` `^1.1.1`, whose entry points also load with `require` (Tailwind 3 configs can import `@inzumer/tokens/tailwind` by name). No change to the components.

## 2.2.0

### Minor Changes

- 7913f71: `Carousel`: new `buttons`, `buttonsPosition` and `indicatorsPosition` props (`start`, `center` or `end`). When buttons and indicators share a side they go together; otherwise each sits on its side of the same row. The buttons are now round, in the primary color, with the components' shadow and chevron icons, and the indicator dots use the primary color (the current one full, the rest faded).
- d54578f: New `Loader`: a spinning or pulsing mark (a ring by default, or your brand's logo in `mark`) with an accessible label, sizes, speeds and inline or stacked layout; with reduced motion it pulses slowly instead of spinning. `Button` gets a `loading` prop: disabled, `aria-busy` and pulsing while it waits. Entry point `./loader`.
- a14c96c: New building blocks, used by the existing components (no visual change): `Field` and `fieldAria` (label, hint and error of `Input`, `Textarea`, `Select` and `Dropdown`), `Chevron` (the arrow of `Select`, `Dropdown`, `Accordion` and `Carousel`) and the `useDialogLayer` hook (exit animation, Escape and backdrop, focus trap and scroll lock of `Modal`, `Drawer` and `BottomSheet`). Entry points `./field`, `./chevron` and `./use-dialog-layer`.

## 2.1.0

### Minor Changes

- e086781: `MediaCard` is renamed to `Showcase` (entry point `./showcase`), and its badge moves from the top-left corner to right above the title, in the text over the gradient. The CSS variables are now `--showcase-scrim`, `--showcase-scrim-mid`, `--showcase-text`, `--showcase-badge-bg` and `--showcase-badge-text`. `MediaCard`, `MediaCardProps` and `./media-card` stay as deprecated aliases until the next major version. The Storybook stories (and the Carousel's) use real photos from the Wikimedia Commons CDN.

### Patch Changes

- 6a5b58d: Package metadata points to the renamed `inzumer-ui-library` repository, and `@inzumer/tokens` is now a regular npm dependency (`^1.1.0`) released from its own `inzumer-tokens` repository. No change to the components.

## 2.0.1

### Patch Changes

- 690b9a6: Tooling only: tests run on Vitest 5 and jsdom 30, and the repo builds with Vite 6. No change to the published components.

## 2.0.0

### Major Changes

- 5e104ab: New `CookieConsent` organism: cookie consent in a single component with three modes — `banner` (bar at the bottom with accept, reject and customize, which opens the preferences), `modal` (only the preferences dialog, opened from outside) and `inline` (the categories with switches inside a page, saved on every change). Controlled with one `value` (`Record<string, boolean>` or `null` while unanswered) and one `onChange`; `getId` gives stable ids for analytics.

  BREAKING CHANGE: `CookieBanner` and `CookiePreferences` (and their `./cookie-banner` / `./cookie-preferences` entry points) are removed. Use `CookieConsent` with `mode="banner"` or `mode="modal"` (`./cookie-consent` entry point); `CookieCategory` is still exported.

### Minor Changes

- d5b9ee5: New `Carousel` (horizontal row with scroll snap and, under the cards, previous/next buttons around indicators that mark the current card and jump to any of them; theme tokens, no autoplay, reduced motion aware, WAI-ARIA carousel pattern) and `MediaCard` (full-bleed photo with a dark gradient for the title and subtitle, optional badge and floating actions, the whole card as a link). Entry points `./carousel` and `./media-card`.
- 914f1b2: `Modal` sizes are aligned: 90% of the viewport width up to 768px, as tall as the content up to 80% of the viewport height (new `maxHeight="tall"` allows 90%). Title and footer stay in place and the content scrolls inside; the footer wraps its buttons on narrow screens. `CookieConsent`'s preferences follow the same size.
- 4a9ff65: `Timeline` entries accept an optional photo (`image: { src, alt }`, lazy loaded, 4:3 and rounded, under the entry's text) or any `media` element, e.g. for the steps of a recipe.

## 1.5.0

### Minor Changes

- 0ce2dbc: Add `Dropdown`: a themed select (WAI-ARIA select-only combobox) whose option list follows the tokens on every device, with keyboard support, hint/error and form submission through a hidden input.

## 1.4.0

### Minor Changes

- 1ef1e81: Add `CookieBanner` (accept / reject / customize consent bar) and `CookiePreferences` (per-category
  choices in a `Modal`, with always-on required categories).

## 1.3.0

### Minor Changes

- 696efcb: Add the `Accordion` component (native `<details>`/`<summary>`) and the `Table` component family
  (`Table`, `TableHead`, `TableBody`, `TableRow`, `TableHeaderCell`, `TableCell`) with a horizontal
  scroll container for small screens.

## 1.2.0

### Minor Changes

- f79f613: Add `Select`, `Textarea` and `Drawer` components and the `useFocusTrap` and `useScrollLock` hooks.
  `Modal` and `BottomSheet` now trap focus while open (returning it to the trigger on close), lock the
  page scroll behind them and use a unique id for their title, so several can coexist on a page.

## 1.1.0

### Minor Changes

- da4060e: **Button**: implement `asChild` (it was typed but ignored). The single child element is rendered
  instead of a `<button>`, receiving the button classes, props and ref; click handlers from both run
  and `className`/`style` are merged. `buttonStyles` is now exported to style other elements.

  **Language**: follow the WAI-ARIA radio group pattern for accessibility. The group is now
  `role="radiogroup"` with `role="radio"` options (`aria-checked` instead of `aria-selected`), a single
  Tab stop, and Arrow keys / Home / End to move the selection. Tests or selectors that queried
  `listbox` / `option` must switch to `radiogroup` / `radio`. Pass a localized `aria-label` in
  non-English UIs.

## 1.0.2

### Patch Changes

- Updated dependencies [74d41a1]
  - @inzumer/tokens@1.1.0

## 1.0.1

### Patch Changes

- 774a94e: Fix `Timeline`'s connecting line being visibly offset from the node dots. The line is a `border-l` on the list, and the dots now center on it via `-translate-x-1/2` instead of a fixed offset that didn't account for the dot's own width.

## 1.0.0

### Major Changes

- First stable release of the rebuilt design system: atomic-design component
  library (14 components across atoms/molecules), public hooks and utils,
  the tokens package (base/semantic tokens, themes, Tailwind preset), and
  Storybook documentation. Replaces the old single-package scaffold
  previously published under these names — the package surface, build
  output, and exports are not compatible with the 0.1.x releases.

### Patch Changes

- Updated dependencies
  - @inzumer/tokens@1.0.0
