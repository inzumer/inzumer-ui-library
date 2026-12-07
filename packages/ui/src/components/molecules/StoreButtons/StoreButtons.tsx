import { cn, idAttributes } from '@utils';
import { useId } from 'react';
import { focusRingStyles } from '@styles/focus';
import { STORE_BADGES } from './StoreButtons.badges';

export type Store = 'appStore' | 'googlePlay';

export type StoreLocale = keyof (typeof STORE_BADGES)['appStore'];

export interface StoreButton {
  store: Store;
  href?: string;
  id?: string;
  track?: string;
}

export interface StoreButtonsProps {
  label: string;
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

const DEFAULT_STORES: StoreButton[] = [{ store: 'appStore' }, { store: 'googlePlay' }];

const LAYOUTS = {
  row: 'flex-row flex-wrap',
  stack: 'flex-col',
} as const;

/** Official App Store and Google Play badges, App Store first; a store without `href` renders as a disabled button that announces `soon`. */
export const StoreButtons = ({
  label,
  stores = DEFAULT_STORES,
  locale = 'en',
  soon,
  layout = 'row',
  className,
}: StoreButtonsProps) => {
  const soonId = useId();
  const ordered = [...stores].sort(
    (a, b) => Number(a.store !== 'appStore') - Number(b.store !== 'appStore'),
  );
  const describedBy = soon ? soonId : undefined;

  return (
    <div
      role="group"
      aria-label={label}
      className={cn('flex items-center justify-center gap-3', LAYOUTS[layout], className)}
    >
      {ordered.map(({ store, href, id, track }) => {
        const badge = (
          <img
            src={STORE_BADGES[store][locale]}
            alt={STORE_NAMES[locale][store]}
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
