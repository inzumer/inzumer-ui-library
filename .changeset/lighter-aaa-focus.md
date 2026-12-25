---
'@inzumer/ui-library': minor
---

Lighter, AAA by default and with the focus on what is highlighted.

- **Weight**: importing one component costs about half. Source maps are no longer published.
- **Focus**: `Modal`, `BottomSheet`, `Drawer`, `Stories` and the full screen `Loader` focus the dialog itself, so it is read whole, instead of its first button. `Snackbar` and the `CookieConsent` banner take the focus when they appear and `Snackbar` gives it back when it closes. `Snackbar` never interrupts someone who is typing, closes with Escape and waits while the pointer or the focus is on it. Turn it off with `focusOnOpen={false}`.
- **Keyboard**: long dialogs scroll with the keyboard, and Escape closes only the top layer.
- **Any project**: `tailwind.css` for Tailwind 4 with a 16 px root and `styles.css` for projects without Tailwind. Every component and hook has its own import.
- **New hooks**: `useAnnouncementFocus` and `useScrollableRegion`.
- **To update**: `@inzumer/tokens` 1.3, `clsx` and `tailwind-merge` are peer dependencies, so each one is downloaded once. `class-variance-authority` is no longer needed. Style props such as `variant` accept `undefined`, not `null`.
