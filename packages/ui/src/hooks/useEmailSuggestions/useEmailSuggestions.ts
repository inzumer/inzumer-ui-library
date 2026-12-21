export const commonEmailDomains = [
  'gmail.com',
  'outlook.com',
  'hotmail.com',
  'yahoo.com',
  'icloud.com',
  'live.com',
  'proton.me',
] as const;

export type UseEmailSuggestionsOptions = {
  domains?: readonly string[];
  limit?: number;
};

export const useEmailSuggestions = (
  email: string,
  { domains = commonEmailDomains, limit = 5 }: UseEmailSuggestionsOptions = {},
): string[] => {
  const atIndex = email.indexOf('@');

  if (atIndex <= 0 || atIndex !== email.lastIndexOf('@') || /\s/.test(email)) {
    return [];
  }

  const localPart = email.slice(0, atIndex);
  const domainPrefix = email.slice(atIndex + 1).toLowerCase();
  const matchingDomains = [
    ...new Set(domains.map((domain) => domain.toLowerCase().replace(/^@/, ''))),
  ]
    .filter((domain) => domain.startsWith(domainPrefix) && domain !== domainPrefix)
    .slice(0, Math.max(0, limit));

  return matchingDomains.map((domain) => `${localPart}@${domain}`);
};
