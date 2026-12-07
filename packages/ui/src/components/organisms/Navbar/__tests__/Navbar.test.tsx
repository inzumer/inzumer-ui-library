import { Navbar } from '@components';
import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

const links = [
  { href: '/learn', label: 'Aprender', current: true },
  { href: '/blog', label: 'Blog' },
];

describe('Navbar', () => {
  it('should name the navigation and mark the current page', () => {
    render(<Navbar brand="Milimon" links={links} />);

    expect(screen.getByRole('navigation', { name: 'Main' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Aprender' })).toHaveAttribute('aria-current', 'page');
    expect(screen.getByRole('link', { name: 'Blog' })).not.toHaveAttribute('aria-current');
  });

  it('should align the links and show the actions', () => {
    render(
      <Navbar
        links={links}
        align="start"
        label="Principal"
        actions={<button type="button">ES</button>}
      />,
    );

    expect(screen.getByRole('navigation', { name: 'Principal' }).querySelector('ul')).toHaveClass(
      'justify-start',
    );
    expect(screen.getByRole('button', { name: 'ES' })).toBeInTheDocument();
  });

  it('should collapse the links into a full-screen menu on small screens', () => {
    render(
      <Navbar
        links={[{ id: 'nav-blog', href: '#blog', label: 'Blog' }, ...links]}
        actions={<button type="button">Descargar</button>}
        menu={{ label: 'Abrir menú', closeLabel: 'Cerrar menú', id: 'nav-menu' }}
        menuContent={<button type="button">ES</button>}
      />,
    );

    const trigger = screen.getByRole('button', { name: 'Abrir menú' });

    expect(trigger).toHaveAttribute('id', 'nav-menu');
    expect(trigger).toHaveClass('md:hidden');
    expect(screen.getByRole('navigation', { name: 'Main' })).toHaveClass('max-md:hidden');
    expect(screen.getByRole('button', { name: 'Descargar' }).parentElement).toHaveClass(
      'max-md:hidden',
    );

    fireEvent.click(trigger);

    const dialog = screen.getByRole('dialog', { name: 'Main' });

    expect(trigger).toHaveAttribute('aria-expanded', 'true');
    expect(dialog.querySelector('#nav-blog-menu')).toHaveTextContent('Blog');
    expect(dialog).toHaveTextContent('ES');

    fireEvent.click(dialog.querySelector('#nav-blog-menu') as HTMLElement);

    expect(trigger).toHaveAttribute('aria-expanded', 'false');
  });
});
