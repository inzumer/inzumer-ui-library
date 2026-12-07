import { StoreButtons } from '@components';
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

describe('StoreButtons', () => {
  it('should render disabled badges, App Store first, that announce they are coming soon', () => {
    render(
      <StoreButtons
        label="Descargar Notedoc"
        locale="es"
        soon="Muy pronto en las tiendas"
        stores={[
          { store: 'googlePlay', id: 'cta-google-play' },
          { store: 'appStore', id: 'cta-app-store', track: 'cta-download-app-store' },
        ]}
      />,
    );
    const buttons = screen.getAllByRole('button');

    expect(screen.getByRole('group', { name: 'Descargar Notedoc' })).toBeInTheDocument();
    expect(buttons.map((button) => button.textContent || button.querySelector('img')?.alt)).toEqual(
      ['Descargar en el App Store', 'Disponible en Google Play'],
    );
    expect(buttons[0]).toBeDisabled();
    expect(buttons[0]).toHaveAttribute('data-testid', 'cta-app-store');
    expect(buttons[0]).toHaveAttribute('data-track', 'cta-download-app-store');
    expect(buttons[0]).toHaveAccessibleDescription('Muy pronto en las tiendas');
  });

  it('should link to the published stores in a new tab', () => {
    render(
      <StoreButtons
        label="Download"
        layout="stack"
        stores={[
          { store: 'appStore', href: 'https://apps.apple.com/app/id1' },
          { store: 'googlePlay', href: 'https://play.google.com/store/apps/details?id=app' },
        ]}
      />,
    );

    expect(screen.queryByRole('button')).not.toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Download on the App Store' })).toHaveAttribute(
      'href',
      'https://apps.apple.com/app/id1',
    );
    expect(screen.getByRole('link', { name: 'Get it on Google Play' })).toHaveAttribute(
      'target',
      '_blank',
    );
  });

  it('should leave the disabled buttons without a description when there is no soon text', () => {
    render(<StoreButtons label="Download" />);

    expect(screen.getAllByRole('button')[0]).not.toHaveAttribute('aria-describedby');
  });
});
