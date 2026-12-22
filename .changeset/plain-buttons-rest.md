---
'@inzumer/ui-library': minor
---

Simplify the Button styles into one flat `cn()` call and make `disabled` an explicit prop. `buttonStyles` accepts `disabled`, `loading` and `className`; it no longer reads the native `disabled` or `aria-busy` attributes, so pass them as options when styling another element.
