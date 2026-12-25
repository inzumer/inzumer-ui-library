import { cn } from '@utils';
import { peerFocusRingStyles } from '@styles/focus';

export const switchLabelStyles = 'inline-flex items-center gap-2';

export const switchLabelDisabledStyles = 'cursor-not-allowed';

export const switchTrackWrapperStyles = 'relative inline-flex h-6 w-11 shrink-0';

export const switchInputStyles = 'peer sr-only';

export const switchLabelTextStyles = 'text-sm text-(--text-primary)';

export interface SwitchTrackStyleProps {
  checked?: boolean | undefined;
  className?: string | undefined;
}

export const switchTrackStyles = ({ checked, className }: SwitchTrackStyleProps): string =>
  cn(
    'absolute inset-0 rounded-full transition-colors duration-150 ease-in-out',
    peerFocusRingStyles,
    'peer-disabled:cursor-not-allowed peer-disabled:opacity-50',
    checked ? 'bg-(--btn-primary-bg)' : 'bg-(--border-strong)',
    className,
  );

export interface SwitchThumbStyleProps {
  checked?: boolean | undefined;
}

export const switchThumbStyles = ({ checked }: SwitchThumbStyleProps): string =>
  cn(
    'absolute left-0.5 top-0.5 h-5 w-5 rounded-full bg-white shadow-xs transition-transform duration-150 ease-in-out',
    checked && 'translate-x-5',
  );
