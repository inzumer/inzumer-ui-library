---
'@inzumer/ui-library': minor
---

Tracking names for Google Tag Manager, separate from ids: every element a component renders by itself takes a `data-track` name next to its id (`closeTrack`, `summaryTrack`, `linkTrack`, `buttonTrack`, `buttonTracks`, `getTrack`, and `track` on `items`, `links`, `options` and `action`). `Dropdown` takes `data-track`. `idAttributes(id, track)` renders it `trackName(page, section, component, action)` builds and validates names like `home.hero.button.descarga-android`, and `trackerFor(path, { routes, locales })` / `pageFromPath` take the page part from the current path with the project's route map (locale prefix, query and dynamic segments never leak). Docs, CLAUDE.md and the new `tracking` agent describe the convention.
