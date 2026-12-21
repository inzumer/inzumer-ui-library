# useEmailSuggestions

Returns complete email addresses for common or custom domains that match the part typed after `@`.
It computes suggestions only; the consuming component chooses how to display and select them.

```tsx
import { useEmailSuggestions } from '@inzumer/ui-library';

const suggestions = useEmailSuggestions('ana@gm');
// ['ana@gmail.com']
```

Pass a custom domain list and result limit when needed:

```tsx
const suggestions = useEmailSuggestions('ana@company', {
  domains: ['company.com', 'company.es'],
  limit: 3,
});
```

The hook returns an empty list until the value contains one `@` after a local part. It also returns
an empty list for an exact domain match or malformed values.
