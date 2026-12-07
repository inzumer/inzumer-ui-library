# ContactForm

Contact form built from the library fields (`Input`, `Select`, `Textarea`, `Button`). It sends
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

- `labels` — `title`, `name`, `email`, `reason`, `reasonPlaceholder`, `message`, `submit`, and the
  optional `namePlaceholder`, `emailPlaceholder`, `messagePlaceholder`, `hint`
- `reasons` — `{ value, label, email? }`; a reason without `email` goes to `email`
- `email` — general address
- `titleAs` — heading level of the title, `h2` (default) or `h3`, to keep the page outline
- `submitId` — stable id (and `data-testid`) for the submit button, e.g. analytics click triggers
- `onSend(url)` — receives the `mailto:` link; opens it with `window.location.assign` by default

## Accessibility

- The form is named by its title (`aria-labelledby`), every field has a visible label and the
  required ones are marked by the browser.
