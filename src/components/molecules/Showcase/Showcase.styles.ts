import { cn, surfaceStyles, type FrameProps } from '@utils';

const ASPECTS = {
  portrait: 'aspect-3/4',
  square: 'aspect-square',
  landscape: 'aspect-4/3',
};

export interface ShowcaseStyleProps extends FrameProps {
  aspect?: keyof typeof ASPECTS | undefined;
  className?: string | undefined;
}

export const showcaseStyles = ({
  aspect = 'portrait',
  className,
  ...frame
}: ShowcaseStyleProps): string =>
  cn(
    'group relative isolate flex flex-col justify-end overflow-hidden rounded-media bg-(--surface-tertiary) elevation-card',
    ASPECTS[aspect],
    surfaceStyles(frame),
    className,
  );

export const showcaseImageStyles = [
  'absolute inset-0 -z-20 h-full w-full',
  'transition-transform duration-500 ease-out group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100',
].join(' ');

export const showcaseScrimStyles = [
  'pointer-events-none absolute inset-0 -z-10',
  'bg-linear-to-t from-(--showcase-scrim,rgb(0_0_0/0.8)) via-(--showcase-scrim-mid,rgb(0_0_0/0.3)) via-45% to-transparent to-75%',
].join(' ');

export const showcaseContentStyles =
  'flex flex-col items-start gap-1 rounded-[inherit] p-4 text-(--showcase-text,#fff)';

export const showcaseTitleStyles = 'rounded-[inherit] text-lg font-bold leading-tight text-inherit';

export const showcaseSubtitleStyles = 'text-sm text-inherit opacity-90';

export const showcaseLinkStyles = [
  'rounded-[inherit] text-inherit no-underline hover:text-inherit',
  'after:absolute after:inset-0 after:z-1 after:rounded-[inherit] after:content-[""]',
  'focus-visible:outline-hidden focus-visible:after:ring-4 focus-visible:after:ring-inset focus-visible:after:ring-(--border-focus)',
].join(' ');

export const showcaseBadgeStyles = 'mb-1 self-start';

export const showcaseActionsStyles =
  'absolute right-3 top-3 z-2 flex gap-2 *:rounded-full *:elevation-floating';
