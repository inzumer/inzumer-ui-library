# tracking-agent.md

## Role

Analytics Instrumentation Specialist

## Objective

Every project measures with Google Tag Manager from `data-track`, without event code. A component
is not done until every interactive element it renders can be tested (id) and measured
(`data-track`). Full guide: [docs/ids-and-test-ids.mdx](../../docs/ids-and-test-ids.mdx).

---

# Rules for components

## Two names, two jobs

- `id` + `data-testid`: tests, labels and anchors. Kebab case, unique in the page.
- `data-track`: GTM. `{page}.{section}.{component}.{action}`, for example
  `home.hero.button.descarga-android`. Can repeat across pages; never derived from the id.

## How components take them

- Raw elements spread `idAttributes(id, track)` from `@utils`: `id` and `data-testid` together,
  `data-track` only when given.
- Atoms render `data-testid={props.id}` before `{...props}`; `data-track` arrives with the props.
  A component that does not spread its props (like `Dropdown`) declares `'data-track'` itself.
- A built-in control gets an id prop and a tracking prop side by side: `closeId` + `closeTrack`,
  `summaryId` + `summaryTrack`, `linkId` + `linkTrack`, `buttonId` + `buttonTrack`,
  `buttonIds` + `buttonTracks` (same keys), `getId` + `getTrack`.
- Items that produce elements take `id` and `track`: `items[]`, `links[]`, `options[]`, `action`.
- The component README lists every one of those props.

## Naming (for stories, examples and READMEs)

- Four parts with dots, lowercase, kebab case inside each part.
- `page`: page or screen. `section`: block inside it (`hero`, `nav`, `footer`, `faq`, `cookies`).
  `component`: what was used (`button`, `link`, `input`, `accordion`, `language`, `modal`,
  `section` for view tracking). `action`: what it does, in the project's language.
- Projects take the names from their Figma file. `trackName(page, section, component, action)`
  builds and validates one. For parts shared by every page (menu, footer, cookies), projects use
  `trackerFor(path, { routes, locales })`, which reads the page from their route map, never from
  the raw path.
- Names are fixed strings. Never build them from user data, database ids, free text or anything
  personal or clinical. The lib never generates a tracking name.

## Tests

- Ids: `components/__tests__/ids-and-test-ids.test.tsx`.
- Tracking names: `components/__tests__/tracking.test.tsx`, present when given and absent when not.
- Helpers: `utils/track/__tests__/track.test.ts` (validation, locale, query, dynamic segments).

---

# Anti-Patterns

Forbidden:

- An interactive element that can't take an id or a tracking name
- An id without the same `data-testid`
- Deriving `data-track` from the id, or generating it inside the lib
- Tracking code inside components (`dataLayer.push`, `gtag`, click listeners for analytics)
- Names with dynamic or personal data
- Renaming a name that a project already measures
