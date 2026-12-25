import {
  COOKIE_CONSENT_CHANGE_EVENT,
  COOKIE_CONSENT_OPEN_EVENT,
  CookieConsent,
  readConsentCookie,
  serializeConsentCookie,
  type CookieChoices,
  type CookieConsentProps,
} from '@components';
import { act, render, screen, waitFor } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import { useState } from 'react';
import { afterEach, describe, expect, it, vi } from 'vitest';

const categories = [
  { id: 'necessary', title: 'Necessary', description: 'Settings on this device.', required: true },
  { id: 'analytics', title: 'Analytics', description: 'Visits, only with your consent.' },
  { id: 'ads', title: 'Advertising', description: 'Personalized ads.' },
];

const labels = {
  title: 'Cookies',
  description: 'We use analytics cookies.',
  accept: 'Accept',
  reject: 'Reject',
  customize: 'Customize',
  preferencesTitle: 'Cookie preferences',
  preferencesDescription: 'Choose which cookies we can use.',
  save: 'Save',
  cancel: 'Cancel',
  required: 'Always on',
};

const Controlled = (
  props: Partial<CookieConsentProps> & { onSaved?: (v: CookieChoices) => void },
) => {
  const [value, setValue] = useState<CookieChoices | null>(null);

  return (
    <CookieConsent
      mode="banner"
      categories={categories}
      labels={labels}
      value={value}
      onChange={(next) => {
        setValue(next);
        props.onSaved?.(next);
      }}
      {...props}
    />
  );
};

describe('CookieConsent', () => {
  it('should focus the banner when it appears', () => {
    render(<Controlled />);
    expect(screen.getByRole('region', { name: 'Cookies' })).toHaveFocus();
  });

  it('shows the banner while unanswered and hides it after accepting', async () => {
    const user = userEvent.setup();
    const onSaved = vi.fn();
    render(<Controlled onSaved={onSaved} />);

    expect(screen.getByRole('region', { name: 'Cookies' })).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Accept' }));

    expect(onSaved).toHaveBeenCalledWith({ analytics: true, ads: true });
    expect(screen.queryByRole('region')).not.toBeInTheDocument();
  });

  it('rejects every optional category', async () => {
    const user = userEvent.setup();
    const onSaved = vi.fn();
    render(<Controlled onSaved={onSaved} />);
    await user.click(screen.getByRole('button', { name: 'Reject' }));
    expect(onSaved).toHaveBeenCalledWith({ analytics: false, ads: false });
  });

  it('customizes from the banner and saves the chosen categories', async () => {
    const user = userEvent.setup();
    const onSaved = vi.fn();
    render(<Controlled onSaved={onSaved} />);

    await user.click(screen.getByRole('button', { name: 'Customize' }));
    const dialog = await screen.findByRole('dialog', { name: 'Cookie preferences' });
    expect(screen.queryByRole('region', { name: 'Cookies' })).not.toBeInTheDocument();
    expect(screen.getByText('Always on')).toBeInTheDocument();
    expect(screen.getByText('Choose which cookies we can use.')).toBeInTheDocument();

    await user.click(screen.getByRole('switch', { name: 'Analytics' }));
    await user.click(screen.getByRole('button', { name: 'Save' }));

    expect(onSaved).toHaveBeenCalledWith({ analytics: true, ads: false });
    await waitFor(() => expect(dialog).not.toBeInTheDocument());
  });

  it('brings the banner back when the preferences are cancelled', async () => {
    const user = userEvent.setup();
    render(<Controlled />);
    await user.click(screen.getByRole('button', { name: 'Customize' }));
    await user.click(await screen.findByRole('button', { name: 'Cancel' }));
    expect(await screen.findByRole('region', { name: 'Cookies' })).toBeInTheDocument();
  });

  it('opens the preferences from outside with the saved answer in modal mode', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    const onOpenChange = vi.fn();
    const { rerender } = render(
      <CookieConsent
        mode="modal"
        categories={categories}
        labels={labels}
        value={{ analytics: true, ads: false }}
        onChange={onChange}
        open={false}
        onOpenChange={onOpenChange}
      />,
    );
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    expect(screen.queryByRole('region')).not.toBeInTheDocument();

    rerender(
      <CookieConsent
        mode="modal"
        categories={categories}
        labels={labels}
        value={{ analytics: true, ads: false }}
        onChange={onChange}
        open
        onOpenChange={onOpenChange}
      />,
    );
    expect(await screen.findByRole('switch', { name: 'Analytics' })).toBeChecked();
    expect(screen.getByRole('switch', { name: 'Advertising' })).not.toBeChecked();

    await user.click(screen.getByRole('switch', { name: 'Advertising' }));
    await user.click(screen.getByRole('button', { name: 'Save' }));
    expect(onChange).toHaveBeenCalledWith({ analytics: true, ads: true });
    expect(onOpenChange).toHaveBeenCalledWith(false);
  });

  it('saves every switch at once in inline mode, with stable ids', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(
      <CookieConsent
        mode="inline"
        categories={categories}
        labels={labels}
        value={null}
        onChange={onChange}
        getId={(kind, name) => `consent-${kind}-${name}`}
        className="custom-class"
      />,
    );

    expect(screen.queryByRole('region')).not.toBeInTheDocument();
    expect(screen.queryByRole('button')).not.toBeInTheDocument();
    const analytics = screen.getByRole('switch', { name: 'Analytics' });
    expect(analytics).toHaveAttribute('id', 'consent-switch-analytics');
    expect(analytics).toHaveAccessibleDescription('Visits, only with your consent.');

    await user.click(analytics);
    expect(onChange).toHaveBeenCalledWith({ analytics: true, ads: false });
  });

  it('uses the given ids on the banner buttons', () => {
    render(
      <Controlled getId={(kind, name) => `consent-${kind}-${name}`} className="custom-class" />,
    );
    expect(screen.getByRole('button', { name: 'Accept' })).toHaveAttribute(
      'id',
      'consent-button-accept',
    );
    expect(screen.getByRole('region')).toHaveClass('custom-class', 'fixed');
  });

  describe('with storage', () => {
    const storage = { name: 'site_consent', version: 2 };

    afterEach(() => vi.restoreAllMocks());

    it('should offer rejecting before accepting with the same weight', () => {
      render(<Controlled />);

      const [reject, accept] = screen.getAllByRole('button');

      expect(reject).toHaveTextContent('Reject');
      expect(accept).toHaveTextContent('Accept');
      expect(accept?.className).toBe(reject?.className);
    });

    it('should save the answer in its cookie and announce it', async () => {
      const user = userEvent.setup();
      const setCookie = vi.spyOn(document, 'cookie', 'set');
      const announced = vi.fn();
      window.addEventListener(COOKIE_CONSENT_CHANGE_EVENT, announced);

      render(
        <CookieConsent mode="banner" categories={categories} labels={labels} storage={storage} />,
      );
      await user.click(await screen.findByRole('button', { name: 'Reject' }));

      expect(setCookie).toHaveBeenCalledWith(expect.stringContaining('site_consent='));
      expect((announced.mock.calls[0]?.[0] as CustomEvent).detail).toEqual({
        analytics: false,
        ads: false,
      });
      expect(screen.queryByRole('region')).not.toBeInTheDocument();
      window.removeEventListener(COOKIE_CONSENT_CHANGE_EVENT, announced);
    });

    it('should hide the banner when the cookie already has an answer and reopen on request', async () => {
      vi.spyOn(document, 'cookie', 'get').mockReturnValue(
        serializeConsentCookie(storage, { analytics: true, ads: false }).split(';')[0] as string,
      );
      const onOpenChange = vi.fn();

      render(
        <CookieConsent
          mode="banner"
          categories={categories}
          labels={labels}
          storage={storage}
          onOpenChange={onOpenChange}
        />,
      );

      await waitFor(() => expect(screen.queryByRole('region')).not.toBeInTheDocument());
      act(() => {
        window.dispatchEvent(new Event(COOKIE_CONSENT_OPEN_EVENT));
      });

      expect(await screen.findByRole('dialog', { name: 'Cookie preferences' })).toBeInTheDocument();
      expect(screen.getByRole('switch', { name: 'Analytics' })).toBeChecked();
      expect(onOpenChange).toHaveBeenCalledWith(true);
    });

    it('should ignore stale, foreign or broken cookies', () => {
      const current = serializeConsentCookie(storage, { analytics: true }, new Date(0));

      expect(readConsentCookie(current.split(';')[0] as string, storage)).toEqual({
        analytics: true,
      });
      expect(readConsentCookie(current, { ...storage, version: 3 })).toBeNull();
      expect(readConsentCookie('other=1', storage)).toBeNull();
      expect(readConsentCookie('site_consent=%7Bbroken', storage)).toBeNull();
      expect(
        readConsentCookie('site_consent=%7B%22version%22%3A2%2C%22choices%22%3A1%7D', storage),
      ).toBeNull();
    });

    it('should default to a year', () => {
      expect(serializeConsentCookie(storage, {})).toContain(`Max-Age=${365 * 86_400}`);
      expect(serializeConsentCookie({ ...storage, days: 1 }, {})).toContain('Max-Age=86400');
    });
  });
});
