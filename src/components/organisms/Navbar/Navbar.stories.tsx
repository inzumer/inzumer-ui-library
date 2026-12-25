import { sharedArgTypes } from '@/test/sharedArgTypes';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Navbar } from './Navbar';
import readme from './README.md?raw';

const meta = {
  title: 'Organisms/Navbar',
  component: Navbar,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: readme.replace(/^#[^\n]*\n+/, ''),
      },
    },
  },
  argTypes: {
    ...sharedArgTypes('actions', 'label', 'className'),
    brand: { description: 'Logo or name.' },
    links: { description: 'Links or groups of links.' },
    menu: { description: 'Texts of the mobile menu. Without it there is no menu.' },
    menuContent: { description: 'Extra content of the mobile menu.' },
    align: { description: 'Alignment of the links.' },
  },

  args: {
    brand: <strong style={{ fontSize: 20 }}>Milimon</strong>,
    links: [
      { href: '#learn', label: 'Aprender', current: true },
      { href: '#calculator', label: 'Calculadora' },
      { href: '#recipes', label: 'Recetas' },
      { href: '#blog', label: 'Blog' },
    ],
  },
} satisfies Meta<typeof Navbar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const AlignEnd: Story = {};

export const AlignStart: Story = { args: { align: 'start' } };

export const Centered: Story = { args: { align: 'center' } };

export const WithActions: Story = {
  args: { actions: <button type="button">ES</button> },
};

export const WithMenu: Story = {
  args: {
    menu: { label: 'Abrir menú', closeLabel: 'Cerrar menú', id: 'nav-menu' },
    menuContent: <span>ES · EN</span>,
  },
  globals: { viewport: { value: 'mobile' } },
};

export const WithGroup: Story = {
  args: {
    align: 'center',
    links: [
      { href: '#learn', label: 'Aprender' },
      { href: '#recipes', label: 'Recetas' },
      {
        id: 'nav-mas',
        label: 'Más',
        items: [
          { id: 'nav-mas-blog', href: '#blog', label: 'Blog' },
          { id: 'nav-mas-ayuda', href: '#help', label: 'Ayuda' },
          { id: 'nav-mas-contacto', href: '#contact', label: 'Contacto' },
        ],
      },
    ],
    menu: { label: 'Abrir menú', closeLabel: 'Cerrar menú', id: 'nav-menu' },
  },
};
