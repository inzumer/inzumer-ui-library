# Carousel

A horizontal row of cards (usually `Showcase`) with **scroll snap** and, under the cards,
**previous/next buttons** and **indicators** that show the current card and jump to any of them. Both are optional and can sit on the left, center or right.
Scrolling is native, so touch swipe and trackpad drag work as usual; tabbing to a card scrolls it
into view. No autoplay.

## Usage

```tsx
import { Carousel, Showcase } from '@inzumer/ui-library';

<Carousel
  label="Featured recipes"
  previousLabel="Previous recipes"
  nextLabel="Next recipes"
  indicatorsLabel="Choose a recipe"
  goToLabel={(index, total) => `Recipe ${index + 1} of ${total}`}
  header={<h2>Featured recipes</h2>}
>
  {recipes.map((recipe) => (
    <Showcase key={recipe.id} src={recipe.photo} alt="" title={recipe.title} href={recipe.url} />
  ))}
</Carousel>;
```

## Props

- `label` — accessible name of the carousel
- `previousLabel`, `nextLabel` — accessible names of the buttons
- `indicators` — show the indicators (default `true`; hidden with a single slide)
- `indicatorStyle` — `dots` (default) or `counter`: "03 / 10" in one line, for long sets such as
  a gallery; screen readers hear `slideLabel` for the current slide
- `indicatorsPosition`, `buttonsPosition` — `start`, `center` (default) or `end`; when both share a side they go together (previous · indicators · next), otherwise each sits on its side of the same row
- `buttonsPosition="sides"` — one chevron over each side of the cards instead of the row below; each one is hidden while there is nothing left to see on its side
- `buttons` — show the previous/next buttons (default `true`); without them people scroll or use the indicators
- Buttons and indicators only appear while the cards overflow the track: when every card fits (for example in a wide grid layout) the carousel shows just the cards
- `indicatorsLabel`, `goToLabel(index, total)` — names of the indicators group and of each
  indicator (`"Go to slide 3"` by default: translate it)
- `slideLabel(index, total)` — name of each slide, `"1 / 5"` by default
- `header` — optional heading or "See all" link above the cards
- `slideClassName` — slide widths; defaults to 80% on mobile, 45% on tablets and 31% on desktop
- `buttonIds` — stable ids (and test ids) for `previous`, `next` and each `indicator(index)`
- `buttonTracks` — the same keys with their `data-track` names for GTM (`home.testimonios.button.siguiente`)

## Notes

- The buttons are round, in the primary color, with the components' shadow; the dots use the primary color too (the current one full, the rest faded).

- Follows the WAI-ARIA carousel pattern with native roles: a labelled region, a labelled group per
  slide ("2 / 5") and `aria-current` on the current indicator. It skips `aria-roledescription`,
  which axe 4.2 (pa11y) marks as needing review on regions and groups.
- While the cards overflow, the track takes keyboard focus (`tabindex="0"`, with the focus ring) so
  people can scroll it with the arrow keys even when the cards have nothing focusable
  (axe `scrollable-region-focusable`). The server render keeps it focusable until the carousel can
  measure, so static HTML and islands that hydrate late pass too.
- Colors come from the theme tokens: the current indicator uses `--btn-primary-bg`, the rest
  `--border-strong`; focus rings use `--border-focus`.
- The buttons scroll one page (90% of the visible width) and are disabled at the edges; each
  indicator has a 24px hit area.
- With `buttonsPosition="sides"` the cards fade out over 64px on each side that hides more of them. The fade goes away
  while the keyboard is on the cards, so the focus ring is always whole.
- With `buttonsPosition="sides"` the buttons are 44px, with a 32px chevron. They sit halfway up the cards;
  `--carousel-buttons-top` moves them, for example to line up with a picture above a label.
  `--carousel-buttons-color` changes the color of their chevrons.
  If the focused one gets hidden at the edge,
  the focus moves to the track, so keyboard users keep their place.
- The cards keep room above and below so their shadows are never cut. On the sides, set `--carousel-bleed` to the
  padding of the page (`className="[--carousel-bleed:16px]"`): the cards line up with the rest of the page, scroll to the
  edge of the screen and keep their whole shadow. Do not set more than that padding, or the page scrolls sideways.
- `--carousel-gap` changes the space between cards (16px). When one card fills the whole width, set it wider than the
  bleed plus the shadow, so the shadow of the next card does not show.
- With `prefers-reduced-motion`, pages jump instead of scrolling smoothly and the indicators don't
  animate.
