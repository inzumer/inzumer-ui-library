const DESCRIPTIONS = {
  className: 'Extra classes. They always win over the component styles.',
  label: 'Accessible name, also visible when the component shows it.',
  rounded: 'Fully rounded corners.',
  hint: 'Help text below the field.',
  error: 'Error text. Marks the field as invalid and is announced.',
  state: 'Visual state. `error` sets it on its own.',
  inputSize: 'Height and text size of the field.',
  required: 'Marks the field as required.',
  open: 'Shows or hides it. The parent owns this value.',
  onClose: 'Runs when the person closes it: button, Escape, outside click or timer.',
  title: 'Main text. Also the accessible name when it has one.',
  footer: 'Actions fixed at the bottom.',
  closeLabel: 'Accessible name of the close button. Without it there is no button.',
  closeId: '`id` and `data-testid` of the close button.',
  closeTrack: '`data-track` of the close button.',
  closeOnBackdropClick: 'Closes when clicking outside.',
  buttonIds: '`id` and `data-testid` of each inner button.',
  buttonTracks: '`data-track` of each inner button.',
  value: 'Current value. The parent owns it.',
  onChange: 'Runs with the new value.',
  options: 'Options to choose from.',
  placeholder: 'Text shown while empty. It does not replace the label.',
  locale: 'Language of dates and texts.',
  min: 'First date allowed (`YYYY-MM-DD`).',
  max: 'Last date allowed (`YYYY-MM-DD`).',
  periods: 'Date ranges painted with a color and a name.',
  weekStartsOn: 'First day of the week: 0 is Sunday, 1 is Monday.',
  startView: 'First view: days of the month or years.',
  icon: 'Icon shown before the text.',
  colors: 'Custom background and text colors. Check the 7:1 contrast.',
  tone: 'Meaning of the message, with its colors.',
  radius: 'Corner radius.',
  checked: 'Whether it is on. The parent owns this value.',
  onCheckedChange: 'Runs with the new checked value.',
  id: '`id`, also used as `data-testid`.',
  'data-track': 'Name that Google Tag Manager reads.',
  name: 'Name of the field in the form.',
  href: 'Destination. Renders a link.',
  previousLabel: 'Accessible name of the previous button.',
  nextLabel: 'Accessible name of the next button.',
  children: 'Content.',
  actions: 'Buttons or links.',
};

type SharedProp = keyof typeof DESCRIPTIONS;
type ArgTypes<Prop extends SharedProp> = Record<Prop, { description: string }>;

export const sharedArgTypes = <Prop extends SharedProp>(...props: Prop[]): ArgTypes<Prop> =>
  Object.fromEntries(
    props.map((prop) => [prop, { description: DESCRIPTIONS[prop] }]),
  ) as ArgTypes<Prop>;

export const frameArgTypes = {
  border: {
    description: 'Line around it. `none` removes it.',
    control: 'select',
    options: ['none', 'default', 'strong'],
  },
  elevation: {
    description: 'Shadow. `none` removes it.',
    control: 'select',
    options: ['none', 'card', 'floating', 'overlay'],
  },
  radius: {
    description: DESCRIPTIONS.radius,
    control: 'select',
    options: ['none', 'sm', 'md', 'lg', 'full', 'control', 'item', 'card', 'media'],
  },
} as const;

export const surfaceArgTypes = {
  ...frameArgTypes,
  background: {
    description: 'Surface color. `none` shows what is behind.',
    control: 'select',
    options: ['none', 'primary', 'secondary', 'tertiary'],
  },
} as const;
