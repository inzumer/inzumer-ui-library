import { cn } from '@utils';

const ALIGNS = {
  start: 'justify-start',
  center: 'justify-center',
  end: 'justify-end',
};

export interface SocialLinksStyleProps {
  align?: keyof typeof ALIGNS | undefined;
  className?: string | undefined;
}

export const socialLinksStyles = ({ align = 'start', className }: SocialLinksStyleProps): string =>
  cn('flex flex-wrap gap-2', ALIGNS[align], className);
