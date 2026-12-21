import { useEmailSuggestions } from '@hooks';
import type { Meta, StoryObj } from '@storybook/react';
import { expect, userEvent, within } from '@storybook/test';
import { useId, useState } from 'react';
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
    rounded: { control: 'boolean' },
    type: {
      control: 'select',
      options: [
        'text',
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
    inputSize: {
      control: 'select',
      options: ['sm', 'md', 'lg'],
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
  render: () => (
    <div className="flex flex-col gap-3">
      <Input inputSize="sm" placeholder="Small" />
      <Input inputSize="md" placeholder="Medium" />
      <Input inputSize="lg" placeholder="Large" />
    </div>
  ),
};

export const Rounded: Story = {
  args: { label: 'Email', placeholder: 'you@example.com', rounded: true },
};

export const Date: Story = {
  args: { label: 'Date', type: 'date' },
};

export const Email: Story = {
  args: { label: 'Email', type: 'email', placeholder: 'you@example.com' },
};

const EmailSuggestionsDemo = () => {
  const [email, setEmail] = useState('');
  const listId = useId();
  const suggestions = useEmailSuggestions(email);

  return (
    <div className="max-w-sm">
      <Input
        label="Email"
        type="email"
        placeholder="you@example.com"
        value={email}
        list={listId}
        onChange={(event) => setEmail(event.currentTarget.value)}
      />
      <datalist id={listId}>
        {suggestions.map((suggestion) => (
          <option key={suggestion} value={suggestion} />
        ))}
      </datalist>
    </div>
  );
};

export const EmailSuggestions: Story = {
  render: () => <EmailSuggestionsDemo />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByLabelText('Email');

    await userEvent.type(input, 'ana@gm');
    await expect(canvasElement.querySelector('datalist option')).toHaveAttribute(
      'value',
      'ana@gmail.com',
    );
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
