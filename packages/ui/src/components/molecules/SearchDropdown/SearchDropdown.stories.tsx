import type { Meta, StoryObj } from '@storybook/react';
import { expect, userEvent, within } from '@storybook/test';
import { useState } from 'react';
import readme from './README.md?raw';
import { SearchDropdown } from './SearchDropdown';

const options = [
  { value: 'AR', label: 'Argentina' },
  { value: 'BR', label: 'Brasil' },
  { value: 'ES', label: 'España' },
  { value: 'IT', label: 'Italia' },
  { value: 'JP', label: 'Japón' },
  { value: 'MX', label: 'México' },
  { value: 'UY', label: 'Uruguay' },
];

const meta = {
  title: 'Molecules/SearchDropdown',
  component: SearchDropdown,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: readme.replace(/^#[^\n]*\n+/, ''),
      },
    },
  },
  argTypes: {
    inputSize: { control: 'select', options: ['sm', 'md', 'lg'] },
    state: { control: 'select', options: ['default', 'error'] },
    rounded: { control: 'boolean' },
    disabled: { control: 'boolean' },
  },
  args: {
    label: 'Country',
    options,
    value: 'AR',
    onChange: () => {},
    searchPlaceholder: 'Type to search',
    emptyText: "We couldn't find that country",
    inputSize: 'md',
    rounded: false,
  },
  render: function Render(args) {
    const [value, setValue] = useState(args.value);

    return (
      <div className="h-80 max-w-xs">
        <SearchDropdown {...args} value={value} onChange={setValue} />
      </div>
    );
  },
} satisfies Meta<typeof SearchDropdown>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const field = canvas.getByRole('combobox');
    await userEvent.click(field);
    await userEvent.type(field, 'japon');
    await userEvent.click(canvas.getByRole('option', { name: 'Japón' }));
    await expect(field).toHaveValue('Japón');
  },
};

export const Rounded: Story = {
  args: { rounded: true },
};

export const WithPlaceholder: Story = {
  args: { value: '', placeholder: 'Pick a country' },
};

export const WithHint: Story = {
  args: { hint: 'Where you live now.' },
};

export const WithError: Story = {
  args: { error: 'Pick a country.' },
};

export const Disabled: Story = {
  args: { disabled: true },
};
