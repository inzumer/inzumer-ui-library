import { cn } from '@utils';
import { focusRingStyles } from '@styles/focus';

export const languageStyles =
  'inline-flex items-center gap-1 rounded-md border border-(--border-default) bg-(--surface-secondary) p-1';

export interface LanguageOptionStyleProps {
  selected?: boolean | undefined;
}

export const languageOptionStyles = ({ selected }: LanguageOptionStyleProps): string =>
  cn(
    'rounded px-2.5 py-1 text-xs font-semibold uppercase transition-colors duration-200 ease-out',
    focusRingStyles,
    selected
      ? 'bg-(--btn-primary-bg) text-(--btn-primary-text)'
      : 'text-(--text-secondary) hover:text-(--text-primary)',
  );
