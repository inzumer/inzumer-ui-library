import { sharedArgTypes } from '@/test/sharedArgTypes';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { expect, userEvent, waitFor, within } from 'storybook/test';
import { EmailInput } from '@components/molecules/EmailInput';
import { Input } from './Input';
import readme from './README.md?raw';

const meta = {
  title: 'Atoms/Input',
  component: Input,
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
      'max',
      'min',
      'className',
      'state',
      'label',
      'hint',
      'error',
      'periods',
      'locale',
      'weekStartsOn',
      'startView',
      'buttonIds',
      'buttonTracks',
    ),
    inputSize: {
      description: 'Height and text size of the field.',
      control: 'select',
      options: ['sm', 'md', 'lg'],
    },
    rounded: { description: 'Fully rounded corners.', control: 'boolean' },
    type: {
      description: 'Native type, or `calendar` for the date picker of the library.',
      control: 'select',
      options: [
        'text',
        'calendar',
        'date',
        'datetime-local',
        'email',
        'number',
        'password',
        'search',
        'tel',
        'time',
        'url',
      ],
    },
  },
} satisfies Meta<typeof Input>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    placeholder: 'Enter text...',
  },
};

export const WithLabel: Story = {
  args: {
    label: 'Email',
    placeholder: 'you@example.com',
    type: 'email',
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByLabelText('Email');

    await userEvent.type(input, 'jane@example.com');
    await expect(input).toHaveValue('jane@example.com');
  },
};

export const WithHint: Story = {
  args: {
    label: 'Username',
    hint: 'This will be visible to other users.',
    placeholder: 'jdoe',
  },
};

export const WithError: Story = {
  args: {
    label: 'Password',
    type: 'password',
    error: 'Password must be at least 8 characters.',
  },
};

export const Disabled: Story = {
  args: {
    label: 'Disabled field',
    placeholder: 'Cannot edit',
    disabled: true,
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByLabelText('Disabled field');

    await expect(input).toBeDisabled();
  },
};

export const Sizes: Story = {
  render: (args) => (
    <div className="flex flex-col gap-3">
      <Input {...args} inputSize="sm" placeholder="Small" />
      <Input {...args} inputSize="md" placeholder="Medium" />
      <Input {...args} inputSize="lg" placeholder="Large" />
    </div>
  ),
};

export const Rounded: Story = {
  args: { label: 'Email', placeholder: 'you@example.com', rounded: true },
};

export const Date: Story = {
  args: { label: 'Date', type: 'date' },
};

const EmailInputDemo = ({
  label,
  placeholder,
  rounded,
}: {
  label: string;
  placeholder: string;
  rounded?: boolean | undefined;
}) => {
  const [value, setValue] = useState('');

  return (
    <EmailInput
      label={label}
      placeholder={placeholder}
      value={value}
      onChange={setValue}
      rounded={rounded}
    />
  );
};

export const Email: Story = {
  args: { label: 'Email', type: 'email', placeholder: 'you@example.com' },
  render: ({ label, placeholder, rounded }) => (
    <div className="max-w-sm">
      <EmailInputDemo label={label ?? 'Email'} placeholder={placeholder ?? ''} rounded={rounded} />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByRole('combobox', { name: 'Email' });
    await userEvent.type(input, 'ana@gm');
    await waitFor(() =>
      expect(canvas.getByRole('option', { name: 'ana@gmail.com' })).toBeVisible(),
    );
    await userEvent.keyboard('{ArrowDown}{Enter}');
    await expect(input).toHaveValue('ana@gmail.com');
  },
};

export const Number: Story = {
  args: { label: 'Quantity', type: 'number', min: 0, step: 1 },
};

export const Password: Story = {
  args: { label: 'Password', type: 'password', autoComplete: 'current-password' },
};

export const Search: Story = {
  args: { label: 'Search', type: 'search', placeholder: 'Search…' },
};

export const Telephone: Story = {
  args: { label: 'Phone', type: 'tel', autoComplete: 'tel', placeholder: '+1 555 0100' },
};

export const Time: Story = {
  args: { label: 'Time', type: 'time' },
};

export const Url: Story = {
  args: { label: 'Website', type: 'url', placeholder: 'https://example.com' },
};
