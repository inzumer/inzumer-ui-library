import type { Meta, StoryObj } from '@storybook/react';
import { expect, within } from '@storybook/test';
import readme from './README.md?raw';
import { SPECIALTIES } from './specialties';
import { SpecialtyIcon } from './SpecialtyIcon';

const meta = {
  title: 'Special/SpecialtyIcon',
  component: SpecialtyIcon,
  tags: ['autodocs'],
  args: { specialty: 'cardiology', className: 'size-10 text-(--text-link)' },
  argTypes: { specialty: { control: 'select', options: SPECIALTIES } },
  parameters: {
    docs: {
      description: {
        component: readme.replace(/^#[^\n]*\n+/, ''),
      },
    },
  },
} satisfies Meta<typeof SpecialtyIcon>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Gallery: Story = {
  render: () => (
    <ul className="grid grid-cols-4 gap-6">
      {SPECIALTIES.map((specialty) => (
        <li key={specialty} className="flex flex-col items-center gap-2 text-(--text-link)">
          <SpecialtyIcon specialty={specialty} className="size-10" />
          <code className="text-xs text-(--text-secondary)">{specialty}</code>
        </li>
      ))}
    </ul>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await expect(canvas.getAllByRole('listitem')).toHaveLength(SPECIALTIES.length);
  },
};
