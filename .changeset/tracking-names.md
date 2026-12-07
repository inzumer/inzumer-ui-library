---
'@inzumer/ui-library': minor
---

Tracking names for Google Tag Manager, separate from ids: every element a component renders by itself takes a `data-track` name next to its id (`closeTrack`, `summaryTrack`, `linkTrack`, `buttonTrack`, `buttonTracks`, `getTrack`, and `track` on `items`, `links`, `options` and `action`). `Dropdown` takes `data-track`. `idAttributes(id, track)` renders it and `trackName(page, section, component, action)` builds names like `home.hero.button.descarga-android`. Docs, CLAUDE.md and the new `tracking` agent describe the convention.
