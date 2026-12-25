import { cn } from '@utils';
import { focusRingStyles } from '@styles/focus';

export const snackbarWrapperStyles =
  'pointer-events-none fixed inset-x-0 bottom-[calc(theme(spacing[2.5])_+_env(safe-area-inset-bottom))] z-50 flex justify-center px-4';

export interface SnackbarStyleProps {
  visible?: boolean | undefined;
  className?: string | undefined;
}

export const snackbarStyles = ({ visible, className }: SnackbarStyleProps): string =>
  cn(
    'pointer-events-auto flex items-center gap-4 rounded-md border border-transparent px-4 py-3 text-sm shadow-lg',
    'bg-(--snackbar-bg) text-(--snackbar-text)',
    'transition-all duration-200 ease-out motion-reduce:transition-none',
    focusRingStyles,
    visible ? 'translate-y-0 opacity-100' : 'translate-y-2 opacity-0',
    className,
  );

export const snackbarActionStyles = [
  '-my-2 -mr-2 inline-flex min-h-11 shrink-0 items-center rounded-sm px-2',
  'font-semibold text-(--snackbar-text) underline underline-offset-2',
  focusRingStyles,
].join(' ');
