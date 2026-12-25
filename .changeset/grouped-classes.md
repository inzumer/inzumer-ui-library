---
'@inzumer/ui-library': minor
---

Components use the grouped classes of `@inzumer/tokens` 1.4 (`focus-ring`, `rounded-control`, `panel`…), so the classes in the page are shorter and a project changes its corners, shadows, control heights, touch size, focus ring and disabled look with one variable each. Nothing changes in how they look. Every color transition now stops with reduced motion.

**To update**: `@inzumer/tokens` 1.4 is required. `cn` knows the new classes, so `className` keeps winning.
