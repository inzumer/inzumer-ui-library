import { sharedArgTypes } from '@/test/sharedArgTypes';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, within } from 'storybook/test';
import { Input } from '@components/atoms/Input';
import { inputStyles } from '@components/atoms/Input/Input.styles';
import { Field, fieldAria } from './Field';
import { formFieldsStyles } from './Field.styles';
import readme from './README.md?raw';

const meta = {
  title: 'Atoms/Field',
  component: Field,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: readme.replace(/^#[^\n]*\n+/, ''),
      },
    },
  },
  argTypes: {
    ...sharedArgTypes('id', 'label', 'hint', 'error', 'className', 'children'),
    labelId: { description: '`id` of the label, to point to it from `aria-labelledby`.' },
    counter: { description: 'Text at the end, such as `12 / 200`.' },
    labelClassName: { description: 'Classes for the label.' },
    errorClassName: { description: 'Classes for the error.' },
    counterClassName: { description: 'Classes for the counter.' },
  },
} satisfies Meta<typeof Field>;

export default meta;
type Story = StoryObj<typeof meta>;

const renderField: Story['render'] = (args) => (
  <Field {...args}>
    <input
      id={args.id}
      {...fieldAria(args.id, args)}
      className={inputStyles({ state: args.error ? 'error' : 'default' })}
    />
  </Field>
);

export const WithHint: Story = {
  args: {
    id: 'slug',
    label: 'Address',
    hint: 'Lowercase, with dashes (e.g. lemon-loaf)',
    children: null,
  },
  render: renderField,
};

export const WithError: Story = {
  args: { ...WithHint.args, error: 'The address is already taken' },
  render: renderField,
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).getByRole('alert')).toHaveTextContent('already taken');
  },
};

export const InAForm: Story = {
  args: WithHint.args,
  render: () => (
    <form className={formFieldsStyles}>
      <Input label="First name" />
      <Input label="Last name" />
      <Input type="calendar" label="Birth date" />
    </form>
  ),
};
