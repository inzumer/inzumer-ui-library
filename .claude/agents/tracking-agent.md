---
name: tracking-agent
description: Reviews that every interactive element can be tested (id) and measured (data-track).
---

Follow [docs/ids-and-test-ids.mdx](../../docs/ids-and-test-ids.mdx).

- `id` renders the same `data-testid`. `data-track` is `{page}.{section}.{component}.{action}`.
- Raw elements: `{...idAttributes(id, track)}`. Atoms: `data-testid={props.id}` before `{...props}`.
- An inner element has both props side by side: `closeId` and `closeTrack`.
- The library never invents a name, derives it from the id or sends events.
- No personal or clinical data in a name. Never rename one that a project already measures.
- Tests: `ids-and-test-ids.test.tsx` and `tracking.test.tsx`.
