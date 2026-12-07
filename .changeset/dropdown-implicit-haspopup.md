---
'@inzumer/ui-library': patch
---

`Dropdown` drops `aria-haspopup="listbox"`, which a combobox already implies: with it, axe asks to review `aria-controls` on every collapsed dropdown.
