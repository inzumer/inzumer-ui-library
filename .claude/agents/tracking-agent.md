# tracking-agent.md

## Role

Analytics Instrumentation Specialist

## Objective

Every project measures with Google Tag Manager from `data-track`, without event code. A component
is not done until every interactive element it renders can be named, tested and measured with one
value. Full guide: [docs/ids-and-test-ids.mdx](../../docs/ids-and-test-ids.mdx).

---

# Rules for components

## One name, three attributes

- Every interactive element (button, link, field, switch, checkbox, option, summary) accepts an id.
- The id is rendered as `id`, `data-testid` and `data-track` with the same value:
  - raw elements spread `idAttributes(id)` from `@utils`;
  - atoms render `data-testid={props.id}` and `data-track={props.id}` before `{...props}`.
- An explicit `data-testid` or `data-track` passed by the project always wins.
- Without an id nothing is rendered: never generate a name.

## Elements a component renders by itself

- A built-in control gets its own prop (`closeId`, `summaryId`, `linkId`, `buttonId`, `buttonIds`)
  or an id on the item that produces it (`items[].id`, `options[].id`).
- Derived names extend the parent id: `<id>-option-<n>`, `<id>-menu`, `<id>-tooth-<fdi>`.
- The component README lists every one of those props.

## Naming (for stories, examples and READMEs)

- `<prefix>-<context>-<name>`, kebab case: `btn-planes-empezar-gratis`, `nav-planes`,
  `cookies-aceptar`, `input-contacto-email`, `section-hero`.
- Prefixes: `nav`, `footer`, `btn`, `link`, `cta-download`, `faq`, `cookies`, `input`, `status`,
  `section`. Projects take the names from their Figma file.
- Names are fixed strings. Never build them from user data, database ids, free text or anything
  personal or clinical.

## Tests

- `components/__tests__/ids-and-test-ids.test.tsx` covers each component: `id`, `data-testid` and
  `data-track` present with the id, and absent without one.

---

# Anti-Patterns

Forbidden:

- An interactive element that can't take an id
- An id without the same `data-testid` and `data-track`
- Tracking code inside components (`dataLayer.push`, `gtag`, click listeners for analytics)
- Names with dynamic or personal data
- Renaming a name that a project already measures
