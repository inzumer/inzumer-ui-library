import { frameArgTypes, sharedArgTypes } from '@/test/sharedArgTypes';
import { Button, Image } from '@components';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, within } from 'storybook/test';
import { photos } from '../Showcase/Showcase.stories';
import { Banner } from './Banner';
import readme from './README.md?raw';

const meta = {
  title: 'Molecules/Banner',
  component: Banner,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: readme.replace(/^#[^\n]*\n+/, ''),
      },
    },
  },
  argTypes: {
    ...frameArgTypes,
    ...sharedArgTypes('className', 'title', 'actions'),
    appearance: {
      description: 'Background style.',
      control: 'select',
      options: ['subtle', 'inverse', 'gradient', 'aurora', 'image'],
    },
    align: {
      description: 'Horizontal alignment of the content.',
      control: 'inline-radio',
      options: ['start', 'center', 'end'],
    },
    overlayColor: {
      description: 'Color of the veil over the photo.',
      control: 'select',
      options: ['black', 'white', 'primary', 'info', 'success', 'warning', 'danger', 'neutral'],
    },
    overlayPosition: {
      description: 'Side where the veil is stronger.',
      control: 'select',
      options: ['left', 'right', 'top', 'bottom', 'center', 'full'],
    },
    isolated: { description: 'Rounded card instead of a full width band.' },
    description: { description: 'Text below the title.' },
    media: { description: 'Image or component at the side.' },
    decoration: { description: 'Decorative element behind the content.' },
    image: { description: 'Background photo.' },
    titleVariant: { description: 'Heading level and size.' },
  },
  args: {
    title: 'Bake something new this week',
    description: 'Seasonal recipes, step by step, with the timings that matter.',
    actions: (
      <>
        <Button id="banner-story-primary">Browse recipes</Button>
        <Button id="banner-story-secondary" variant="secondary">
          Learn more
        </Button>
      </>
    ),
  },
} satisfies Meta<typeof Banner>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Subtle: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await expect(
      canvas.getByRole('region', { name: 'Bake something new this week' }),
    ).toBeVisible();
  },
};

export const Inverse: Story = { args: { appearance: 'inverse' } };

export const Gradient: Story = { args: { appearance: 'gradient' } };

export const Aurora: Story = { args: { appearance: 'aurora', align: 'center' } };

const image = { appearance: 'image', image: photos.focaccia.src } as const;

export const ImageLeft: Story = { args: { ...image, overlayPosition: 'left' } };

export const ImageRight: Story = { args: { ...image, overlayPosition: 'right' } };

export const ImageTop: Story = { args: { ...image, overlayPosition: 'top' } };

export const ImageBottom: Story = { args: { ...image, overlayPosition: 'bottom' } };

export const ImageCenter: Story = { args: { ...image, overlayPosition: 'center' } };

export const WhiteVeil: Story = {
  args: { ...image, image: photos.mise.src, overlayColor: 'white', overlayPosition: 'left' },
};

export const TokenVeils: Story = {
  render: (args) => (
    <div className="flex flex-col gap-6">
      {(['primary', 'info', 'success', 'warning', 'danger', 'neutral'] as const).map((color) => (
        <Banner
          key={color}
          {...args}
          {...image}
          image={photos.scones.src}
          overlayColor={color}
          title={`Veil: ${color}`}
          actions={undefined}
        />
      ))}
    </div>
  ),
};

export const WithMedia: Story = {
  args: {
    appearance: 'gradient',
    media: <Image src={photos.scones.src} alt={photos.scones.alt} rounded="md" />,
  },
};

export const WithDecoration: Story = {
  args: {
    appearance: 'gradient',
    align: 'center',
    decoration: (
      <span className="absolute top-1/2 left-1/2 size-[480px] -translate-1/2 rounded-full border border-white/20" />
    ),
  },
};

export const Framed: Story = {
  args: { border: 'strong', elevation: 'card', radius: 'card' },
};
