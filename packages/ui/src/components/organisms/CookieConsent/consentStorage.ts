import type { CookieChoices } from './CookieConsent';

export interface CookieConsentStorage {
  name: string;
  version: number;
  days?: number;
}

export const COOKIE_CONSENT_CHANGE_EVENT = 'cookie-consent:change';

export const COOKIE_CONSENT_OPEN_EVENT = 'cookie-consent:open';

const DAY_IN_SECONDS = 86_400;

const DEFAULT_DAYS = 365;

const isChoices = (value: unknown): value is CookieChoices =>
  typeof value === 'object' &&
  value !== null &&
  Object.values(value).every((choice) => typeof choice === 'boolean');

/** Saved choices of the storage's policy version, or `null` when missing, stale or unreadable. */
export const readConsentCookie = (
  cookies: string,
  { name, version }: CookieConsentStorage,
): CookieChoices | null => {
  const entry = cookies
    .split(';')
    .map((part) => part.trim())
    .find((part) => part.startsWith(`${name}=`));

  try {
    const record = JSON.parse(decodeURIComponent(entry?.slice(name.length + 1) ?? 'null')) as {
      version?: number;
      choices?: unknown;
    } | null;

    return record?.version === version && isChoices(record.choices) ? record.choices : null;
  } catch {
    return null;
  }
};

/** First-party cookie with the choices, the policy version and the date, without personal data. */
export const serializeConsentCookie = (
  { name, version, days = DEFAULT_DAYS }: CookieConsentStorage,
  choices: CookieChoices,
  now: Date = new Date(),
): string => {
  const record = JSON.stringify({ version, choices, savedAt: now.toISOString() });

  return `${name}=${encodeURIComponent(record)}; Max-Age=${days * DAY_IN_SECONDS}; Path=/; SameSite=Lax; Secure`;
};
