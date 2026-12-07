---
'@inzumer/ui-library': minor
---

Every id now also renders as `data-track` (the attribute Google Tag Manager reads), next to `id` and `data-testid`: `idAttributes(id)` and the atoms (`Button`, `Link`, `IconLink`, `Chip`, `Input`, `Textarea`, `Select`, `Switch`, `Checkbox`, `Dropdown`) set it, and an explicit `data-track` still wins. Docs, CLAUDE.md and the new `tracking` agent describe the `<prefix>-<context>-<name>` naming.
