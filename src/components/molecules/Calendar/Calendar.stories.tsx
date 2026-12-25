import { sharedArgTypes } from '@/test/sharedArgTypes';
import { useStoryState } from '@/test/useStoryState';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn, userEvent, within } from 'storybook/test';
import { Calendar, type CalendarProps } from './Calendar';
import readme from './README.md?raw';

const meta = {
  title: 'Molecules/Calendar',
  component: Calendar,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: readme.replace(/^#[^\n]*\n+/, ''),
      },
    },
  },
  argTypes: {
    ...sharedArgTypes('value', 'periods', 'weekStartsOn', 'buttonIds', 'buttonTracks'),
    onSelect: { description: 'Runs with the chosen date (`YYYY-MM-DD`).', action: 'select' },
    min: { description: 'First date allowed (`YYYY-MM-DD`).', control: 'text' },
    max: { description: 'Last date allowed (`YYYY-MM-DD`).', control: 'text' },
    locale: {
      description: 'Language of dates and texts.',
      control: 'select',
      options: ['en', 'es', 'it'],
    },
    startView: {
      description: 'First view: days of the month or years.',
      control: 'select',
      options: ['days', 'years'],
    },
    labels: { description: 'Texts of the buttons.' },
    cellTestId: { description: 'Test id of each day.' },
    rounded: { description: 'Fully rounded corners.', control: 'boolean' },
    clearable: { description: 'Shows a button to clear the date.', control: 'boolean' },
    focusOnMount: { description: 'Focuses the chosen day when it appears.' },
  },
  args: { 'aria-label': 'Calendar', value: '2026-12-22', rounded: true, onSelect: fn() },
} satisfies Meta<typeof Calendar>;

export default meta;
type Story = StoryObj<typeof meta>;

const SPANISH_LABELS = {
  previousMonth: 'Mes anterior',
  nextMonth: 'Mes siguiente',
  previousYear: 'Año anterior',
  nextYear: 'Año siguiente',
  chooseYear: 'Elegí el año',
  today: 'Hoy',
  clear: 'Borrar',
};

const CalendarDemo = ({ value: initialValue = '', onSelect, ...args }: CalendarProps) => {
  const [value, setValue] = useStoryState(initialValue);

  return (
    <div className="max-w-[36rem]">
      <Calendar
        {...args}
        value={value}
        onSelect={(date) => {
          setValue(date);
          onSelect(date);
        }}
      />
    </div>
  );
};

export const Default: Story = {
  render: (args) => <CalendarDemo {...args} />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await userEvent.click(canvas.getByRole('button', { name: 'Thursday, December 24, 2026' }));
    await expect(canvas.getByRole('gridcell', { selected: true })).toHaveTextContent('24');
  },
};

export const Periods: Story = {
  args: {
    'aria-label': 'Calendario',
    locale: 'es',
    labels: SPANISH_LABELS,
    periods: [
      { from: '2026-12-03', to: '2026-12-07', label: 'Período', tone: 'error' },
      { from: '2026-12-14', to: '2026-12-19', label: 'Días fértiles', tone: 'success' },
      { from: '2026-12-30', to: '2027-01-03', label: 'Próximo período', tone: 'warning' },
    ],
  },
  render: (args) => <CalendarDemo {...args} />,
};

export const PeriodVariants: Story = {
  args: {
    'aria-label': 'Calendario',
    locale: 'es',
    labels: SPANISH_LABELS,
    value: '2026-12-15',
    periods: [
      {
        from: '2026-12-31',
        to: '2027-01-04',
        label: 'Período estimado',
        color: '#c8372d',
        variant: 'dashed',
      },
      {
        from: '2026-12-12',
        to: '2026-12-18',
        label: 'Días fértiles estimados',
        color: '#8fe3d3',
        textColor: '#1e1b39',
        variant: 'solid',
      },
      {
        from: '2026-12-17',
        to: '2026-12-17',
        label: 'Ovulación estimada',
        color: '#0b5c55',
        textColor: '#ffffff',
        variant: 'dot',
      },
      {
        from: '2026-12-03',
        to: '2026-12-07',
        label: 'Período',
        color: '#ff8a7d',
        textColor: '#1e1b39',
        variant: 'solid',
      },
    ],
  },
  render: (args) => <CalendarDemo {...args} />,
};

export const PregnancyStages: Story = {
  args: {
    'aria-label': 'Calendario',
    locale: 'es',
    labels: SPANISH_LABELS,
    periods: [
      { from: '2026-09-14', to: '2026-12-13', label: 'Primer trimestre', tone: 'info' },
      { from: '2026-12-14', to: '2027-03-21', label: 'Segundo trimestre', tone: 'primary' },
      { from: '2027-03-22', to: '2027-06-21', label: 'Tercer trimestre', color: '#14b8a6' },
    ],
  },
  render: (args) => <CalendarDemo {...args} />,
};

export const Years: Story = {
  args: { value: '', startView: 'years', max: '2026-12-22' },
  render: (args) => <CalendarDemo {...args} />,
};
