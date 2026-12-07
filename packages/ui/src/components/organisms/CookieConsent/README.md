# CookieConsent

Cookie consent in one component, with three modes: the **banner** at the bottom of the page, the
**preferences dialog** and the **inline** settings for a privacy or settings page. Controlled (you
store the answer) or, with `storage`, kept in a first-party cookie by the component itself. Either
way, load non-essential scripts only after the person allows them.

## Usage

```tsx
import { CookieConsent, type CookieChoices } from '@inzumer/ui-library';

const categories = [
  { id: 'necessary', title: 'Necessary', description: 'Settings on this device.', required: true },
  { id: 'analytics', title: 'Analytics', description: 'Google Analytics, only with your consent.' },
];

// Every page: banner until there is an answer; "Customize" opens the preferences.
// `open` / `onOpenChange` also let a footer link reopen them later.
<CookieConsent
  mode="banner"
  categories={categories}
  value={consent} // CookieChoices | null
  onChange={saveConsent}
  open={preferencesOpen}
  onOpenChange={setPreferencesOpen}
  labels={labels}
/>;

// Privacy page: the same categories with switches, saved on every change.
<CookieConsent
  mode="inline"
  categories={categories}
  value={consent}
  onChange={saveConsent}
  labels={labels}
/>;
```

## Modes

| Mode     | Shows                                                                         | `onChange` gets                            |
| -------- | ----------------------------------------------------------------------------- | ------------------------------------------ |
| `banner` | The bar while `value === null`, plus the dialog when customizing or `open`    | All on (accept), all off (reject) or saved |
| `modal`  | Only the dialog, controlled with `open` / `onOpenChange`                      | The saved preferences                      |
| `inline` | The category list with switches (no buttons, no heading: the page gives them) | The answer after each switch               |

On a static site (Astro) no function has to cross into the island: pass `storage`, listen for the
change event and reopen the preferences with the open event.

```astro
<CookieConsent client:idle mode="banner" categories={categories} labels={labels}
  storage={{ name: 'site_consent', version: 1 }} />
<script>
  import { COOKIE_CONSENT_CHANGE_EVENT, COOKIE_CONSENT_OPEN_EVENT } from '@inzumer/ui-library';
  window.addEventListener(COOKIE_CONSENT_CHANGE_EVENT, (event) => applyConsent(event.detail));
  settingsLink.addEventListener('click', () => window.dispatchEvent(new Event(COOKIE_CONSENT_OPEN_EVENT)));
</script>
```

## Props

- `categories` — `{ id, title, description, required? }`; required ones show `labels.required`
  instead of a switch and never appear in the answer
- `value` — `Record<string, boolean>` of the optional categories, or `null` while unanswered
- `labels` — `title`, `description` (banner), `accept`, `reject`, `customize`,
  `preferencesTitle`, `preferencesDescription?`, `save`, `cancel`, `required`
- `storage` — `{ name, version, days? }`: reads and writes the answer in that cookie
  (`{ version, choices, savedAt }`, `Secure`, `SameSite=Lax`, 365 days by default), renders nothing
  until it has read it, dispatches `COOKIE_CONSENT_CHANGE_EVENT` on `window` with the choices as
  `detail` and opens the preferences on `COOKIE_CONSENT_OPEN_EVENT`. `value` and `onChange` become
  optional (`onChange` still runs). `readConsentCookie` reads the same cookie elsewhere
- `getId(kind, name)` — stable ids for buttons (`accept`, `reject`, `customize`, `save`,
  `cancel`) and switches (category id), also their test ids
- `getTrack(kind, name)` — the same elements' `data-track` names for GTM
  (`home.cookies.button.aceptar`)

## Notes

- Rejecting is as easy as accepting (GDPR / ePrivacy): Reject comes first and both share the same
  variant, size and prominence, nothing pre-selected; customizing starts with every optional category off.
- The banner is a labelled `region`, not a modal: the page stays usable while it's shown.
- The dialog is the library `Modal` (focus trapped, Escape closes). It starts from the saved
  answer every time it opens; cancelling discards the changes.
- Replaces `CookieBanner` and `CookiePreferences` (removed in 2.0.0).
