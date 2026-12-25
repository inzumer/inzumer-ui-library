import { sharedArgTypes } from '@/test/sharedArgTypes';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, userEvent, within } from 'storybook/test';
import { formFieldsStyles } from '@components/atoms/Field';
import { Input } from '@components/atoms/Input';
import readme from './README.md?raw';
import { Textarea } from './Textarea';

const meta = {
  title: 'Atoms/Textarea',
  component: Textarea,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: readme.replace(/^#[^\n]*\n+/, ''),
      },
    },
  },
  argTypes: {
    ...sharedArgTypes('className', 'state', 'label', 'hint', 'error'),
    inputSize: {
      description: 'Height and text size of the field.',
      control: 'select',
      options: ['sm', 'md', 'lg'],
    },
    resize: {
      description: 'Lets the person resize it.',
      control: 'select',
      options: ['vertical', 'none'],
    },
    rounded: { description: 'Fully rounded corners.', control: 'boolean' },
    showCount: {
      description: 'Shows the characters used when there is a `maxLength`.',
      control: 'boolean',
    },
    maxLength: { description: 'Most characters allowed.', control: 'number' },
    rows: { description: 'Visible lines.', control: 'number' },
  },
} satisfies Meta<typeof Textarea>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { label: 'Prices', hint: 'One price per line.', rows: 5 },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const textarea = canvas.getByRole('textbox', { name: 'Prices' });
    await userEvent.type(textarea, '4500{Enter}5200');
    await expect(textarea).toHaveValue('4500\n5200');
  },
};

export const WithError: Story = {
  args: { label: 'Prices', error: 'Add at least two prices.', rows: 5 },
};

export const WithLimit: Story = {
  args: { label: 'Note', hint: 'Anything worth remembering.', maxLength: 40 },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.type(canvas.getByRole('textbox', { name: 'Note' }), 'Take it with food');
    await expect(canvas.getByText('17/40')).toBeVisible();
  },
};

export const InARoundedForm: Story = {
  args: { label: 'Description', maxLength: 500, rounded: true },
  render: (args) => (
    <form className={formFieldsStyles}>
      <Input rounded label="Name" />
      <Textarea {...args} />
    </form>
  ),
};
