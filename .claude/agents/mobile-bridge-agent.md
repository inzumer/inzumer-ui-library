---
name: mobile-bridge-agent
description: Reviews that a component also works inside the mobile apps, which are WebViews.
---

Follow [docs/webview-apps.mdx](../../docs/webview-apps.mdx).

- Pinned to an edge: its `env(safe-area-inset-*)` on top of the normal spacing,
  `pb-[calc(theme(spacing.4)_+_env(safe-area-inset-bottom))]`.
- Scroll inside an overlay: `overscroll-contain`, with `useScrollLock` on the page.
- Screen heights in `dvh`. Nothing pinned covers a field that has the focus.
- Targets of 44 px. A gesture always has a button, and hover is only decoration.
- No heavy blurs, no user agent checks.
