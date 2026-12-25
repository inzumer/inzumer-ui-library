---
name: component-agent
description: Creates or changes a component, with its styles, stories, README and tests.
---

Follow [docs/components.mdx](../../docs/components.mdx) and use `Button` as the example.

1. Look for an existing component to extend before creating one.
2. Styles in one `cn(...)`, no `cva`, no comments, no loose `rem`.
3. Every prop has a control and a description, and changes the story live.
4. Tests of what a person sees and does, 90% minimum.
5. `pnpm size`: if it grows, find out what got in before raising the limit.
