---
'@inzumer/ui-library': major
---

`StoreButtons` no longer embeds the badges in base64: they ship as files in `@inzumer/ui-library/badges/` (`app-store-{es,en}.svg`, `google-play-{es,en}.webp`, unmodified) and the new required `badges` prop takes their URLs (a string or an imported image with `src`). Each `<img>` gets its natural `width`/`height` at 48 px tall, so pages stop repeating ~50 KB of inline images per instance and reserve the badge space.

BREAKING CHANGE: pass `badges={{ appStore, googlePlay }}` with the imported files; a store without a badge is not rendered.
