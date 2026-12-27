import { sharedArgTypes } from '@/test/sharedArgTypes';
import { RichText, Showcase } from '@components';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, userEvent, within } from 'storybook/test';
import { photos } from '../Showcase/Showcase.stories';
import { Carousel } from './Carousel';
import readme from './README.md?raw';

const recipes = [
  ['Lemon loaf', 'Sweet · 45 min', photos.lemonLoaf],
  ['Carrot cake', 'Sweet · 1 h 10 min', photos.carrotCake],
  ['Scones', 'Sweet · 35 min', photos.scones],
  ['Quiche', 'Savory · 50 min', photos.quiche],
  ['Focaccia', 'Savory · 3 h', photos.focaccia],
] as const;

const meta = {
  title: 'Molecules/Carousel',
  component: Carousel,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: readme.replace(/^#[^\n]*\n+/, ''),
      },
    },
  },
  argTypes: {
    ...sharedArgTypes(
      'label',
      'children',
      'previousLabel',
      'nextLabel',
      'buttonIds',
      'buttonTracks',
    ),
    slideLabel: { description: 'Accessible name of each slide.' },
    goToLabel: { description: 'Accessible name of each dot.' },
    indicatorsLabel: { description: 'Accessible name of the group of dots.' },
    indicators: { description: 'Shows the dots or the counter.' },
    indicatorStyle: {
      description: 'Dots or counter.',
      control: 'inline-radio',
      options: ['dots', 'counter'],
    },
    indicatorsPosition: {
      description: 'Where the indicators go.',
      control: 'inline-radio',
      options: ['start', 'center', 'end'],
    },
    buttons: { description: 'Shows the previous and next buttons.' },
    buttonsPosition: {
      description: 'Where the buttons go.',
      control: 'inline-radio',
      options: ['start', 'center', 'end', 'sides'],
    },
    header: { description: 'Content above the slides.' },
    slideClassName: { description: 'Classes for each slide.' },
  },
} satisfies Meta<typeof Carousel>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Recipes: Story = {
  args: {
    label: 'Featured recipes',
    previousLabel: 'Previous recipes',
    nextLabel: 'Next recipes',
    indicatorsLabel: 'Choose a recipe',
    goToLabel: (index, total) => `Recipe ${index + 1} of ${total}`,
    header: <h2 style={{ fontSize: '2rem', fontWeight: 700 }}>Featured recipes</h2>,
    children: recipes.map(([title, subtitle, photo]) => (
      <Showcase
        key={title}
        src={photo.src}
        alt=""
        title={title}
        subtitle={subtitle}
        href={`#${title}`}
      />
    )),
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole('button', { name: 'Previous recipes' })).toBeDisabled();
    await expect(canvas.getAllByRole('group', { name: /\/ 5$/ })).toHaveLength(5);
    await expect(canvas.getByRole('button', { name: 'Recipe 1 of 5' })).toHaveAttribute(
      'aria-current',
      'true',
    );
    await userEvent.click(canvas.getByRole('button', { name: 'Next recipes' }));
  },
};

export const Counter: Story = {
  args: {
    ...Recipes.args,
    indicatorStyle: 'counter',
    indicatorsPosition: 'start',
    buttonsPosition: 'end',
    slideClassName: 'w-full sm:w-full lg:w-full',
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText('01')).toBeInTheDocument();
    await expect(canvas.queryByRole('button', { name: 'Recipe 1 of 5' })).toBeNull();
  },
};

export const IndicatorsOnly: Story = {
  args: { ...Recipes.args, buttons: false },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.queryByRole('button', { name: 'Next recipes' })).toBeNull();
  },
};

export const ButtonsRightIndicatorsLeft: Story = {
  args: { ...Recipes.args, buttonsPosition: 'end', indicatorsPosition: 'start' },
};

export const TogetherOnTheRight: Story = {
  args: { ...Recipes.args, buttonsPosition: 'end', indicatorsPosition: 'end' },
};

export const ButtonsOnTheSides: Story = {
  args: { ...Recipes.args, buttonsPosition: 'sides', indicators: false },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.queryByRole('button', { name: 'Previous recipes' })).toBeNull();
    await expect(canvas.getByRole('button', { name: 'Next recipes' })).toBeVisible();
  },
};

export const UpToTheEdge: Story = {
  args: {
    ...Recipes.args,
    buttons: false,
    className: '[--carousel-bleed:16px]',
    children: recipes.map(([title, subtitle]) => (
      <div
        key={title}
        className="flex h-full flex-col gap-2 rounded-lg bg-(--surface-secondary) p-4 shadow-lg"
      >
        <RichText as="h3">{title}</RichText>
        <RichText as="p">{subtitle}</RichText>
      </div>
    )),
  },
  play: async ({ canvasElement }) => {
    const track = canvasElement.querySelector('[data-carousel-track]');
    const card = track?.firstElementChild?.getBoundingClientRect();
    const area = track?.getBoundingClientRect();
    await expect((card?.left ?? 0) - (area?.left ?? 0)).toBe(16);
    await expect((card?.top ?? 0) - (area?.top ?? 0)).toBe(12);
    await expect((area?.bottom ?? 0) - (card?.bottom ?? 0)).toBe(20);
  },
};
