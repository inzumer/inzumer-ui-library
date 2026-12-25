# EmailInput

A controlled email field with a themed, keyboard-accessible suggestion list. It uses
`useEmailSuggestions` for domain matching and the same option list styles as `Dropdown`.

```tsx
import { EmailInput } from '@inzumer/ui-library';

<EmailInput label="Email" value={email} onChange={setEmail} />;
```

`onChange` receives the complete email string. Pass `domains` to replace the common provider list,
or `suggestionLimit` to limit the number of options. The label inset follows the rounded control
when `rounded` is enabled. Arrow keys move through suggestions, Enter selects the active option, and
Escape closes the list. Tapping the field again closes it too, and it comes back while typing.
