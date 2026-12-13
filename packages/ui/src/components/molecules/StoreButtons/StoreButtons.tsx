import { cn, idAttributes } from '@utils';
import { useId } from 'react';
import { focusRingStyles } from '@styles/focus';

export type Store = 'appStore' | 'googlePlay';

export type StoreLocale = 'es' | 'en';

export type StoreBadgeSource = string | { src: string };

export interface StoreButton {
  store: Store;
  href?: string;
  id?: string;
  track?: string;
}

export interface StoreButtonsProps {
  label: string;
  badges: Partial<Record<Store, StoreBadgeSource>>;
  stores?: StoreButton[];
  locale?: StoreLocale;
  soon?: string;
  layout?: 'row' | 'stack';
  className?: string;
}

export const STORE_NAMES: Record<StoreLocale, Record<Store, string>> = {
  es: { appStore: 'Descargar en el App Store', googlePlay: 'Disponible en Google Play' },
  en: { appStore: 'Download on the App Store', googlePlay: 'Get it on Google Play' },
};

export const STORE_BADGE_HEIGHT = 48;

export const STORE_BADGE_WIDTHS: Record<Store, Record<StoreLocale, number>> = {
  appStore: { es: 144, en: 144 },
  googlePlay: { es: 162, en: 161 },
};

const DEFAULT_STORES: StoreButton[] = [{ store: 'appStore' }, { store: 'googlePlay' }];

const LAYOUTS = {
  row: 'flex-row flex-wrap',
  stack: 'flex-col',
} as const;

/** Official App Store and Google Play badges, App Store first, from the files in `@inzumer/ui-library/badges`; a store without `href` renders as a disabled button that announces `soon`. */
export const StoreButtons = ({
  label,
  badges,
  stores = DEFAULT_STORES,
  locale = 'en',
  soon,
  layout = 'row',
  className,
}: StoreButtonsProps) => {
  const soonId = useId();
  const ordered = stores
    .flatMap((button) => {
      const source = badges[button.store];

      return source ? [{ ...button, src: typeof source === 'string' ? source : source.src }] : [];
    })
    .sort((a, b) => Number(a.store !== 'appStore') - Number(b.store !== 'appStore'));
  const describedBy = soon ? soonId : undefined;

  return (
    <div
      role="group"
      aria-label={label}
      className={cn('flex items-center justify-center gap-3', LAYOUTS[layout], className)}
    >
      {ordered.map(({ store, src, href, id, track }) => {
        const badge = (
          <img
            src={src}
            alt={STORE_NAMES[locale][store]}
            width={STORE_BADGE_WIDTHS[store][locale]}
            height={STORE_BADGE_HEIGHT}
            decoding="async"
            className="block h-full w-auto"
            draggable={false}
          />
        );
        const shared = {
          ...idAttributes(id, track),
          className: cn('inline-flex h-12 shrink-0 rounded-[8px]', focusRingStyles),
        };

        return href ? (
          <a key={store} {...shared} href={href} target="_blank" rel="noopener noreferrer">
            {badge}
          </a>
        ) : (
          <button
            key={store}
            {...shared}
            type="button"
            disabled
            aria-describedby={describedBy}
            className={cn(shared.className, 'cursor-not-allowed')}
          >
            {badge}
          </button>
        );
      })}
      {soon && (
        <span id={soonId} className="sr-only">
          {soon}
        </span>
      )}
    </div>
  );
};
