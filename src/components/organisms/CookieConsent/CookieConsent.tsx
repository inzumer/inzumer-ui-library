import { useAnnouncementFocus } from '@hooks';
import { cn } from '@utils';
import { useEffect, useId, useRef, useState, type ReactNode } from 'react';
import { Button } from '@components/atoms/Button';
import { RichText } from '@components/atoms/RichText';
import { Switch } from '@components/atoms/Switch';
import { Modal } from '@components/molecules/Modal';
import {
  COOKIE_CONSENT_CHANGE_EVENT,
  COOKIE_CONSENT_OPEN_EVENT,
  readConsentCookie,
  serializeConsentCookie,
  type CookieChoices,
  type CookieConsentStorage,
} from './consentStorage';
import {
  cookieBannerActionsStyles,
  cookieBannerButtonStyles,
  cookieBannerContentStyles,
  cookieBannerStyles,
  cookieBannerTitleStyles,
  cookieCategoryHeaderStyles,
  cookieCategoryListStyles,
  cookieCategoryRequiredStyles,
  cookieCategoryStyles,
  cookieCategoryTitleStyles,
  cookiePreferencesIntroStyles,
  cookieTextStyles,
} from './CookieConsent.styles';

export interface CookieCategory {
  id: string;
  title: string;
  description: ReactNode;
  required?: boolean;
}

export type CookieConsentMode = 'banner' | 'modal' | 'inline';

export interface CookieConsentLabels {
  title: ReactNode;
  description: ReactNode;
  accept: string;
  reject: string;
  customize: string;
  preferencesTitle: ReactNode;
  preferencesDescription?: ReactNode;
  save: string;
  cancel: string;
  required: string;
}

export interface CookieConsentProps {
  mode: CookieConsentMode;
  categories: CookieCategory[];
  value?: CookieChoices | null;
  onChange?: (value: CookieChoices) => void;
  storage?: CookieConsentStorage;
  labels: CookieConsentLabels;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  getId?: (kind: 'button' | 'switch', name: string) => string;
  getTrack?: (kind: 'button' | 'switch', name: string) => string;
  className?: string;
}

const choicesFor = (categories: CookieCategory[], enabled: boolean): CookieChoices =>
  Object.fromEntries(
    categories.filter((category) => !category.required).map(({ id }) => [id, enabled]),
  );

interface CategoryListProps {
  categories: CookieCategory[];
  value: CookieChoices;
  onToggle: (id: string, enabled: boolean) => void;
  requiredLabel: string;
  switchId: (name: string) => string;
  switchTrack: (name: string) => string | undefined;
}

const CategoryList = ({
  categories,
  value,
  onToggle,
  requiredLabel,
  switchId,
  switchTrack,
}: CategoryListProps) => (
  <ul className={cookieCategoryListStyles}>
    {categories.map((category) => {
      const descriptionId = `${switchId(category.id)}-description`;

      return (
        <li key={category.id} className={cookieCategoryStyles}>
          <div className={cookieCategoryHeaderStyles}>
            {category.required ? (
              <>
                <RichText as="h3" variant="p2" className={cookieCategoryTitleStyles}>
                  {category.title}
                </RichText>
                <RichText as="span" variant="p4" className={cookieCategoryRequiredStyles}>
                  {requiredLabel}
                </RichText>
              </>
            ) : (
              <Switch
                id={switchId(category.id)}
                data-track={switchTrack(category.id)}
                label={category.title}
                checked={value[category.id] === true}
                onCheckedChange={(checked) => onToggle(category.id, checked)}
                aria-describedby={descriptionId}
              />
            )}
          </div>
          <RichText as="p" id={descriptionId} variant="p3" className={cookieTextStyles}>
            {category.description}
          </RichText>
        </li>
      );
    })}
  </ul>
);

export const CookieConsent = ({
  mode,
  categories,
  value: controlledValue,
  onChange: onControlledChange,
  storage,
  labels,
  open,
  onOpenChange,
  getId,
  getTrack,
  className,
}: CookieConsentProps) => {
  const baseId = useId();
  const id = (kind: 'button' | 'switch', name: string) =>
    getId ? getId(kind, name) : `${baseId}-${kind}-${name}`;
  const track = (kind: 'button' | 'switch', name: string) => getTrack?.(kind, name);
  const titleId = useId();
  const [innerOpen, setInnerOpen] = useState(false);
  const [stored, setStored] = useState<CookieChoices | null | undefined>(undefined);
  const value = storage ? (stored ?? null) : (controlledValue ?? null);
  const { name: cookieName, version = 0 } = storage ?? {};

  useEffect(() => {
    if (cookieName) {
      setStored(readConsentCookie(document.cookie, { name: cookieName, version }));
    }
  }, [cookieName, version]);

  useEffect(() => {
    const openPreferences = () => {
      setInnerOpen(true);
      onOpenChange?.(true);
    };

    if (cookieName) {
      window.addEventListener(COOKIE_CONSENT_OPEN_EVENT, openPreferences);
    }

    return () => window.removeEventListener(COOKIE_CONSENT_OPEN_EVENT, openPreferences);
  }, [cookieName, onOpenChange]);

  const onChange = (next: CookieChoices) => {
    if (storage) {
      document.cookie = serializeConsentCookie(storage, next);
      setStored(next);
      window.dispatchEvent(new CustomEvent(COOKIE_CONSENT_CHANGE_EVENT, { detail: next }));
    }

    onControlledChange?.(next);
  };
  const [draft, setDraft] = useState<CookieChoices>({});
  const preferencesOpen = open ?? innerOpen;
  const bannerRef = useRef<HTMLElement>(null);
  const showsBanner =
    mode === 'banner' && value === null && (!storage || stored !== undefined) && !preferencesOpen;
  const [wasOpen, setWasOpen] = useState(preferencesOpen);

  useAnnouncementFocus(showsBanner, bannerRef);

  if (preferencesOpen !== wasOpen) {
    setWasOpen(preferencesOpen);
    if (preferencesOpen) {
      setDraft({ ...choicesFor(categories, false), ...value });
    }
  }

  const setOpen = (next: boolean) => {
    setInnerOpen(next);
    onOpenChange?.(next);
  };

  const toggle = (categoryId: string, enabled: boolean) =>
    mode === 'inline'
      ? onChange({ ...choicesFor(categories, false), ...value, [categoryId]: enabled })
      : setDraft((current) => ({ ...current, [categoryId]: enabled }));

  if (storage && stored === undefined) {
    return null;
  }

  if (mode === 'inline') {
    return (
      <div className={className}>
        <CategoryList
          categories={categories}
          value={value ?? {}}
          onToggle={toggle}
          requiredLabel={labels.required}
          switchId={(name) => id('switch', name)}
          switchTrack={(name) => track('switch', name)}
        />
      </div>
    );
  }

  return (
    <>
      {showsBanner && (
        <section
          ref={bannerRef}
          tabIndex={-1}
          aria-labelledby={titleId}
          className={cn(cookieBannerStyles, className)}
        >
          <div className={cookieBannerContentStyles}>
            <RichText as="h2" id={titleId} variant="s1" className={cookieBannerTitleStyles}>
              {labels.title}
            </RichText>
            <RichText as="p" variant="p3" className={cookieTextStyles}>
              {labels.description}
            </RichText>
            <div className={cookieBannerActionsStyles}>
              <Button
                id={id('button', 'reject')}
                data-track={track('button', 'reject')}
                type="button"
                variant="secondary"
                className={cookieBannerButtonStyles}
                onClick={() => onChange(choicesFor(categories, false))}
              >
                {labels.reject}
              </Button>
              <Button
                id={id('button', 'accept')}
                data-track={track('button', 'accept')}
                type="button"
                variant="secondary"
                className={cookieBannerButtonStyles}
                onClick={() => onChange(choicesFor(categories, true))}
              >
                {labels.accept}
              </Button>
              <Button
                id={id('button', 'customize')}
                data-track={track('button', 'customize')}
                type="button"
                variant="ghost"
                className={cookieBannerButtonStyles}
                onClick={() => setOpen(true)}
              >
                {labels.customize}
              </Button>
            </div>
          </div>
        </section>
      )}
      <Modal
        open={preferencesOpen}
        onClose={() => setOpen(false)}
        title={labels.preferencesTitle}
        className={mode === 'modal' ? className : undefined}
        footer={
          <>
            <Button
              id={id('button', 'cancel')}
              data-track={track('button', 'cancel')}
              type="button"
              variant="ghost"
              onClick={() => setOpen(false)}
            >
              {labels.cancel}
            </Button>
            <Button
              id={id('button', 'save')}
              data-track={track('button', 'save')}
              type="button"
              onClick={() => {
                onChange(draft);
                setOpen(false);
              }}
            >
              {labels.save}
            </Button>
          </>
        }
      >
        {labels.preferencesDescription && (
          <RichText as="p" variant="p3" className={cookiePreferencesIntroStyles}>
            {labels.preferencesDescription}
          </RichText>
        )}
        <CategoryList
          categories={categories}
          value={draft}
          onToggle={toggle}
          requiredLabel={labels.required}
          switchId={(name) => id('switch', name)}
          switchTrack={(name) => track('switch', name)}
        />
      </Modal>
    </>
  );
};
