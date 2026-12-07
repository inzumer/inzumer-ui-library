# ContactForm

Contact form built from the library fields (`Input`, `Dropdown`, `Textarea`, `Button`). It sends
nothing to a server: on submit it opens the visitor's mail app with the subject and body filled in,
addressed to the team of the chosen reason, so a static site needs no backend.

## Usage

```tsx
import { ContactForm } from '@inzumer/ui-library';

<ContactForm
  labels={labels}
  email="hola@notedoc.app"
  reasons={[
    { value: 'support', label: 'Soporte', email: 'soporte@notedoc.app' },
    { value: 'press', label: 'Prensa' },
  ]}
  submitId="btn-contacto-enviar-mensaje"
/>;
```

## Props

- `labels` — `title`, `name`, `email`, `reason`, `reasonPlaceholder`, `reasonError`, `message`, `submit`, and the
  optional `namePlaceholder`, `emailPlaceholder`, `messagePlaceholder`, `hint`
- `reasons` — `{ value, label, email? }`; a reason without `email` goes to `email`
- `category` — optional second selector before the reason (for example, who signs up: person,
  clinic or private doctor): `{ label, placeholder, error, options: { value, label, track? }[] }`.
  It is required when present and its label goes into the subject (`Reason · Category · Name`)
- `email` — general address
- `titleAs` — heading level of the title, `h2` (default) or `h3`, to keep the page outline
- `submitId` — stable id (and `data-testid`) for the submit button
- `submitTrack`, `fieldTracks` (`name`, `email`, `category`, `reason`, `message`) and `reasons[].track` — `data-track` names for GTM
- `onSend(url)` — receives the `mailto:` link; opens it with `window.location.assign` by default

## Accessibility

- The form is named by its title (`aria-labelledby`), every field has a visible label and the
  required ones are marked by the browser.
- The reason is a `Dropdown`: themed list on every device, arrows, Home/End, Enter/Space, Escape
  and typeahead, announced as a combobox. Sending without a reason focuses it and shows
  `reasonError` as its error. With `category`, an empty category gets the focus first and shows
  `category.error`.
