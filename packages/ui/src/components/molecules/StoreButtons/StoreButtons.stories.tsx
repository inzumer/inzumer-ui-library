import type { Meta, StoryObj } from '@storybook/react';
import { expect, within } from '@storybook/test';
import readme from './README.md?raw';
import { StoreButtons } from './StoreButtons';

const meta = {
  title: 'Molecules/StoreButtons',
  component: StoreButtons,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: readme.replace(/^#[^\n]*\n+/, ''),
      },
    },
  },
  args: {
    label: 'Descargar la app',
    locale: 'es',
    soon: 'Muy pronto en las tiendas',
    layout: 'row',
  },
  argTypes: {
    locale: { control: 'inline-radio', options: ['es', 'en'] },
    layout: { control: 'inline-radio', options: ['row', 'stack'] },
  },
} satisfies Meta<typeof StoreButtons>;

export default meta;
type Story = StoryObj<typeof meta>;

export const ComingSoon: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await expect(canvas.getByRole('button', { name: 'Descargar en el App Store' })).toBeDisabled();
  },
};

export const Published: Story = {
  args: {
    locale: 'en',
    label: 'Download the app',
    stores: [
      { store: 'appStore', href: 'https://apps.apple.com/' },
      { store: 'googlePlay', href: 'https://play.google.com/store/apps' },
    ],
  },
};

export const Stacked: Story = {
  args: { layout: 'stack' },
};
