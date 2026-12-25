import { cn } from '@utils';

export const languageStyles = 'inline-flex items-center gap-1 rounded-control panel p-1';

export interface LanguageOptionStyleProps {
  selected?: boolean | undefined;
}

export const languageOptionStyles = ({ selected }: LanguageOptionStyleProps): string =>
  cn(
    'rounded px-2.5 py-1 text-xs font-semibold uppercase transition-colors duration-200 ease-out',
    'focus-ring',
    selected ? 'btn-fill--primary' : 'text-(--text-secondary) hover:text-(--text-primary)',
  );
