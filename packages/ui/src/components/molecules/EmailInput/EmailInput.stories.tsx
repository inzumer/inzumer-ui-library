import type { Meta, StoryObj } from '@storybook/react';
import { expect, userEvent, within } from '@storybook/test';
import { useState } from 'react';
import { EmailInput } from './EmailInput';
import readme from './README.md?raw';

const meta = {
  title: 'Molecules/EmailInput',
  component: EmailInput,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: readme.replace(/^#[^\n]*\n+/, ''),
      },
    },
  },
} satisfies Meta<typeof EmailInput>;

export default meta;
type Story = StoryObj<typeof meta>;

const EmailInputDemo = ({ rounded = false }: { rounded?: boolean }) => {
  const [value, setValue] = useState('');

  return (
    <div className="max-w-sm">
      <EmailInput
        label="Email"
        placeholder="you@example.com"
        value={value}
        onChange={setValue}
        rounded={rounded}
      />
    </div>
  );
};

export const Suggestions: Story = {
  args: { value: '', onChange: () => {} },
  render: () => <EmailInputDemo />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByRole('combobox', { name: 'Email' });

    await userEvent.type(input, 'ana@gm');
    await expect(canvas.getByRole('option', { name: 'ana@gmail.com' })).toBeVisible();
    await userEvent.keyboard('{ArrowDown}{Enter}');
    await expect(input).toHaveValue('ana@gmail.com');
  },
};

export const Rounded: Story = {
  args: { value: '', onChange: () => {} },
  render: () => <EmailInputDemo rounded />,
};
