import {
  Accordion,
  BottomSheet,
  Breadcrumbs,
  Button,
  Carousel,
  ContactForm,
  CookieConsent,
  Drawer,
  Dropdown,
  Filter,
  Input,
  Language,
  Link,
  Modal,
  Navbar,
  Showcase,
  Snackbar,
  SocialLinks,
} from '@components';
import { render, screen } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import { afterEach, describe, expect, it, vi } from 'vitest';

const expectTrack = (element: HTMLElement | null, track: string) =>
  expect(element).toHaveAttribute('data-track', track);

describe('tracking', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('passes data-track through the atoms and never derives it from the id', () => {
    render(
      <>
        <Button id="hero-download" data-track="home.hero.button.descarga-android">
          Download
        </Button>
        <Link data-track="home.footer.link.contacto" href="/contact">
          Contact
        </Link>
        <Input id="contact-email" label="Email" data-track="contacto.form.input.email" />
        <Button id="plain-save">Save</Button>
      </>,
    );

    expectTrack(
      screen.getByRole('button', { name: 'Download' }),
      'home.hero.button.descarga-android',
    );
    expectTrack(screen.getByRole('link', { name: 'Contact' }), 'home.footer.link.contacto');
    expectTrack(screen.getByLabelText('Email'), 'contacto.form.input.email');
    expect(screen.getByRole('button', { name: 'Save' })).not.toHaveAttribute('data-track');
  });

  it('tracks the elements molecules render themselves', () => {
    expect.hasAssertions();
    vi.spyOn(HTMLElement.prototype, 'scrollWidth', 'get').mockReturnValue(600);
    render(
      <>
        <Accordion summary="More" summaryTrack="help.faq.accordion.pagos">
          Body
        </Accordion>
        <Breadcrumbs
          items={[{ track: 'help.header.link.inicio', label: 'Home', href: '/' }]}
          current="Page"
        />
        <Carousel
          label="Cards"
          previousLabel="Previous"
          nextLabel="Next"
          buttonTracks={{ indicator: (index) => `home.testimonios.button.slide-${index + 1}` }}
        >
          <p>One</p>
          <p>Two</p>
        </Carousel>
        <Filter
          label="Filter"
          options={[{ value: 'all', label: 'All', track: 'home.recetas.chip.todas' }]}
          value="all"
          onChange={vi.fn()}
          previousLabel="Previous filters"
          nextLabel="Next filters"
        />
        <Language
          options={[
            { value: 'es', label: 'ES', track: 'home.nav.language.es' },
            { value: 'en', label: 'EN', track: 'home.nav.language.en' },
          ]}
          value="es"
          onChange={vi.fn()}
        />
        <Snackbar
          open
          onClose={vi.fn()}
          message="Deleted"
          duration={0}
          action={{ track: 'history.list.button.deshacer', label: 'Undo', onClick: vi.fn() }}
        />
        <Showcase
          linkTrack="home.casos.link.belo"
          href="/belo"
          title="Belo"
          src="/belo.png"
          alt=""
        />
        <SocialLinks
          links={[
            { track: 'home.footer.link.x', href: 'https://x.com', label: 'X', icon: <svg /> },
          ]}
        />
      </>,
    );

    expectTrack(screen.getByText('More').closest('summary'), 'help.faq.accordion.pagos');
    expectTrack(screen.getByRole('link', { name: 'Home' }), 'help.header.link.inicio');
    expectTrack(
      screen.getByRole('button', { name: 'Go to slide 2' }),
      'home.testimonios.button.slide-2',
    );
    expectTrack(screen.getByRole('button', { name: 'All' }), 'home.recetas.chip.todas');
    expectTrack(screen.getByRole('radio', { name: 'EN' }), 'home.nav.language.en');
    expectTrack(screen.getByRole('button', { name: 'Undo' }), 'history.list.button.deshacer');
    expectTrack(screen.getByRole('link', { name: 'Belo' }), 'home.casos.link.belo');
    expectTrack(screen.getByRole('link', { name: 'X' }), 'home.footer.link.x');
  });

  it('tracks the close button of the overlays', () => {
    expect.hasAssertions();
    render(
      <>
        <Modal
          open
          onClose={vi.fn()}
          title="Modal"
          closeLabel="Close modal"
          closeTrack="a.b.modal.cerrar"
        >
          Content
        </Modal>
        <BottomSheet
          open
          onClose={vi.fn()}
          title="Sheet"
          closeLabel="Close sheet"
          closeTrack="a.b.sheet.cerrar"
        >
          Content
        </BottomSheet>
        <Drawer
          open
          onClose={vi.fn()}
          title="Drawer"
          closeLabel="Close drawer"
          closeTrack="a.b.drawer.cerrar"
        >
          Content
        </Drawer>
      </>,
    );

    expectTrack(screen.getByRole('button', { name: 'Close modal' }), 'a.b.modal.cerrar');
    expectTrack(screen.getByRole('button', { name: 'Close sheet' }), 'a.b.sheet.cerrar');
    expectTrack(screen.getByRole('button', { name: 'Close drawer' }), 'a.b.drawer.cerrar');
  });

  it('tracks the navbar links, the dropdown and its options', async () => {
    expect.hasAssertions();
    render(
      <>
        <Navbar links={[{ track: 'home.nav.link.planes', href: '/plans', label: 'Plans' }]} />
        <Dropdown
          label="Reason"
          data-track="contacto.form.dropdown.motivo"
          options={[{ value: 'help', label: 'Help', track: 'contacto.form.option.ayuda' }]}
          value="help"
          onChange={vi.fn()}
        />
      </>,
    );

    expectTrack(screen.getByRole('link', { name: 'Plans' }), 'home.nav.link.planes');
    const trigger = screen.getByRole('combobox');
    expectTrack(trigger, 'contacto.form.dropdown.motivo');
    await userEvent.click(trigger);
    expectTrack(screen.getByRole('option', { name: 'Help' }), 'contacto.form.option.ayuda');
  });

  it('tracks the cookie consent buttons and switches with getTrack', () => {
    expect.hasAssertions();
    const labels = {
      title: 'Cookies',
      description: 'We use analytics cookies.',
      accept: 'Accept',
      reject: 'Reject',
      customize: 'Customize',
      preferencesTitle: 'Cookie preferences',
      save: 'Save',
      cancel: 'Cancel',
      required: 'Always on',
    };
    const categories = [
      { id: 'necessary', title: 'Necessary', description: 'Always on', required: true },
      { id: 'analytics', title: 'Analytics', description: 'Visits' },
    ];
    const getTrack = (kind: string, name: string) => `home.cookies.${kind}.${name}`;
    render(
      <>
        <CookieConsent
          mode="banner"
          categories={categories}
          value={null}
          onChange={vi.fn()}
          labels={labels}
          getTrack={getTrack}
        />
        <CookieConsent
          mode="inline"
          categories={categories}
          value={null}
          onChange={vi.fn()}
          labels={labels}
          getTrack={getTrack}
        />
      </>,
    );

    expectTrack(screen.getByRole('button', { name: 'Accept' }), 'home.cookies.button.accept');
    expectTrack(screen.getByRole('switch', { name: 'Analytics' }), 'home.cookies.switch.analytics');
  });

  it('tracks the navbar menu, its links and its close button', async () => {
    expect.hasAssertions();
    render(
      <Navbar
        links={[{ track: 'home.nav.link.planes', href: '/plans', label: 'Plans' }]}
        menu={{
          label: 'Open menu',
          closeLabel: 'Close menu',
          track: 'home.nav.button.menu',
          closeTrack: 'home.menu.button.cerrar',
          linkTrack: (track) => track.replace('.nav.', '.menu.'),
        }}
      />,
    );

    const trigger = screen.getByRole('button', { name: 'Open menu' });
    expectTrack(trigger, 'home.nav.button.menu');
    await userEvent.click(trigger);
    const dialog = screen.getByRole('dialog');
    expectTrack(dialog.querySelector('a[href="/plans"]') as HTMLElement, 'home.menu.link.planes');
    expectTrack(screen.getByRole('button', { name: 'Close menu' }), 'home.menu.button.cerrar');
  });

  it('reuses the link name in the menu without linkTrack', async () => {
    expect.hasAssertions();
    render(
      <Navbar
        links={[{ track: 'home.nav.link.planes', href: '/plans', label: 'Plans' }]}
        menu={{ label: 'Open menu', closeLabel: 'Close menu' }}
      />,
    );

    await userEvent.click(screen.getByRole('button', { name: 'Open menu' }));
    expectTrack(
      screen.getByRole('dialog').querySelector('a[href="/plans"]') as HTMLElement,
      'home.nav.link.planes',
    );
  });

  it('tracks the contact form fields, reasons and submit button', async () => {
    expect.hasAssertions();
    render(
      <ContactForm
        labels={{
          title: 'Write to us',
          name: 'Name',
          email: 'Email',
          reason: 'Reason',
          reasonPlaceholder: 'Choose a reason',
          reasonError: 'Choose why you write',
          message: 'Message',
          submit: 'Send message',
        }}
        reasons={[{ value: 'support', label: 'Support', track: 'contacto.form.option.soporte' }]}
        email="hi@example.com"
        submitTrack="contacto.form.button.enviar"
        fieldTracks={{
          name: 'contacto.form.input.nombre',
          email: 'contacto.form.input.email',
          reason: 'contacto.form.dropdown.motivo',
          message: 'contacto.form.input.mensaje',
        }}
      />,
    );

    expectTrack(screen.getByLabelText('Name'), 'contacto.form.input.nombre');
    expectTrack(screen.getByLabelText('Email'), 'contacto.form.input.email');
    expectTrack(screen.getByLabelText('Message'), 'contacto.form.input.mensaje');
    expectTrack(
      screen.getByRole('button', { name: 'Send message' }),
      'contacto.form.button.enviar',
    );
    const reason = screen.getByRole('combobox', { name: /Reason/ });
    expectTrack(reason, 'contacto.form.dropdown.motivo');
    await userEvent.click(reason);
    expectTrack(screen.getByRole('option', { name: 'Support' }), 'contacto.form.option.soporte');
  });
});
