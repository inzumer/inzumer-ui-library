import { cn } from '@utils';

export interface CardStyleProps {
  padding?: boolean | undefined;
  className?: string | undefined;
}

export const cardStyles = ({ padding = true, className }: CardStyleProps): string =>
  cn(
    'rounded-xl border border-(--border-default) bg-(--surface-secondary)',
    'shadow-xs',
    padding && 'p-6',
    className,
  );

export const cardHeaderStyles = 'flex flex-col gap-1.5 p-6';

export const cardTitleStyles = 'text-lg font-semibold leading-none text-(--text-primary)';

export const cardDescriptionStyles = 'text-sm text-(--text-secondary)';

export const cardContentStyles = 'px-6 pb-6';

export const cardFooterStyles = 'flex items-center px-6 pb-6';
