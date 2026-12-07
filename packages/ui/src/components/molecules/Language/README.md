# Language

A generic segmented option switch — despite the name, it isn't tied to
i18n or any specific language list. Use it for any small, mutually-exclusive set of options
(2–4ish) where every choice should stay visible at once, like a unit toggle or a view switcher —
not just language pickers.

## Usage

```tsx
import { Language } from '@inzumer/ui-library';

const options = [
  { value: 'es', label: 'ES' },
  { value: 'en', label: 'EN' },
];
const [value, setValue] = useState('es');

<Language options={options} value={value} onChange={setValue} />;
```

## Props

- `options` — `{ value, label }[]`
- `value` / `onChange` — controlled, same pattern as `Switch`
- No i18n library wiring included — call your i18n library's language-change function from
  `onChange` yourself
- `options[].id` — stable id (and `data-testid`) for each option
- `options[].track` — its `data-track` name for GTM (`home.nav.language.en`)
- `options[].href` — renders that option as a link (`<a href hreflang>`) so the switch works on
  static sites without passing a function: clicking or pressing Enter opens the page, Arrow keys only
  move focus, and `onChange` becomes optional

```astro
<Language
  client:idle
  aria-label="Idioma"
  value="es"
  options={[
    { value: 'es', label: 'ES', href: '/' },
    { value: 'en', label: 'EN', href: '/en' },
  ]}
/>
```

## Accessibility

- Follows the WAI-ARIA **radio group** pattern: `role="radiogroup"` with a `role="radio"` per
  option (`aria-checked`), a single Tab stop on the checked option, and **Arrow keys / Home / End**
  to move the selection.
- The group defaults to the English name "Language selector": pass a localized `aria-label` (or
  `aria-labelledby`) in non-English UIs.

## Notes

- The selected option paints its own background (with a color transition), so it reads correctly in
  server-rendered HTML before hydration and contrast checkers measure the right colors.
