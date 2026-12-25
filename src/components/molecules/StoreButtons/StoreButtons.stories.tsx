import { sharedArgTypes } from '@/test/sharedArgTypes';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, within } from 'storybook/test';
import appStoreEn from '../../../assets/badges/app-store-en.svg';
import appStoreEs from '../../../assets/badges/app-store-es.svg';
import googlePlayEn from '../../../assets/badges/google-play-en.webp';
import googlePlayEs from '../../../assets/badges/google-play-es.webp';
import readme from './README.md?raw';
import { StoreButtons } from './StoreButtons';

const BADGES = {
  es: { appStore: appStoreEs, googlePlay: googlePlayEs },
  en: { appStore: appStoreEn, googlePlay: googlePlayEn },
};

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
    badges: BADGES.es,
    locale: 'es',
    soon: 'Muy pronto en las tiendas',
    layout: 'row',
  },
  argTypes: {
    ...sharedArgTypes('label', 'className'),
    badges: { description: 'Official badge images.' },
    stores: { description: 'Stores to show, with their links.' },
    locale: {
      description: 'Language of the badges.',
      control: 'inline-radio',
      options: ['es', 'en'],
    },
    soon: { description: 'Text while the app is not published.' },
    layout: {
      description: 'Side by side or stacked.',
      control: 'inline-radio',
      options: ['row', 'stack'],
    },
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
    badges: BADGES.en,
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
