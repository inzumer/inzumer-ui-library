---
'@inzumer/ui-library': patch
---

Carousel: the track stays keyboard-focusable in the server render until it can measure, so pages checked before hydration pass `scrollable-region-focusable`.
