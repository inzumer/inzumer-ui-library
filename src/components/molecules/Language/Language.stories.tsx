import { sharedArgTypes } from '@/test/sharedArgTypes';
import { useStoryState } from '@/test/useStoryState';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn, userEvent, within } from 'storybook/test';
import { Language } from './Language';
import readme from './README.md?raw';

const options = [
  { value: 'es', label: 'ES' },
  { value: 'en', label: 'EN' },
  { value: 'it', label: 'IT' },
];

const meta = {
  title: 'Molecules/Language',
  component: Language,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: readme.replace(/^#[^\n]*\n+/, ''),
      },
    },
  },
  argTypes: {
    ...sharedArgTypes('options', 'value', 'onChange'),
  },
} satisfies Meta<typeof Language>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    options,
    value: 'es',
    onChange: fn(),
  },
  render: function Render(args) {
    const [value, setValue] = useStoryState(args.value);

    return (
      <Language
        {...args}
        value={value}
        onChange={(next) => {
          setValue(next);
          args.onChange?.(next);
        }}
      />
    );
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const esOption = canvas.getByRole('radio', { name: 'ES' });
    const enOption = canvas.getByRole('radio', { name: 'EN' });

    await expect(esOption).toHaveAttribute('aria-checked', 'true');

    await userEvent.click(enOption);
    await expect(enOption).toHaveAttribute('aria-checked', 'true');
    await expect(esOption).toHaveAttribute('aria-checked', 'false');

    await userEvent.keyboard('{ArrowLeft}');
    await expect(esOption).toHaveAttribute('aria-checked', 'true');
    await expect(esOption).toHaveFocus();
  },
};

export const Links: Story = {
  args: {
    'aria-label': 'Idioma',
    value: 'es',
    options: [
      { value: 'es', label: 'ES', href: '#es' },
      { value: 'en', label: 'EN', href: '#en' },
    ],
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await expect(canvas.getByRole('radio', { name: 'EN' })).toHaveAttribute('href', '#en');
    await expect(canvas.getByRole('radio', { name: 'ES' })).toHaveAttribute('aria-checked', 'true');
  },
};
