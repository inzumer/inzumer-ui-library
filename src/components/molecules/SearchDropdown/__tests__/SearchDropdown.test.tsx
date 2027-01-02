import { SearchDropdown } from '@components';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import { useState } from 'react';
import { afterEach, describe, expect, it, vi } from 'vitest';

const options = [
  { value: 'AR', label: 'Argentina', track: 'profile.data.option.ar' },
  { value: 'ES', label: 'España' },
  { value: 'JP', label: 'Japón' },
];

type HarnessProps = Partial<Parameters<typeof SearchDropdown>[0]>;

const Harness = ({ value: initial = 'AR', onChange = vi.fn(), ...props }: HarnessProps) => {
  const [value, setValue] = useState(initial);

  return (
    <SearchDropdown
      id="country"
      label="Country"
      options={options}
      value={value}
      searchPlaceholder="Type to search"
      emptyText="No country found"
      onChange={(next) => {
        setValue(next);
        onChange(next);
      }}
      {...props}
    />
  );
};

const field = () => screen.getByRole('combobox', { name: 'Country' });

const labels = () => screen.getAllByRole('option').map((option) => option.textContent);

describe('SearchDropdown', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
    Reflect.deleteProperty(Element.prototype, 'scrollIntoView');
  });

  it('shows the selected option, and opens the whole list ready to search', async () => {
    const user = userEvent.setup();
    render(<Harness />);
    expect(field()).toHaveValue('Argentina');
    expect(field()).toHaveAttribute('data-testid', 'country');
    expect(screen.queryByRole('listbox')).not.toBeInTheDocument();

    await user.click(field());

    expect(field()).toHaveValue('');
    expect(field()).toHaveAttribute('placeholder', 'Type to search');
    expect(labels()).toEqual(['Argentina', 'España', 'Japón']);
    expect(screen.getByRole('option', { selected: true })).toHaveTextContent('Argentina');
    expect(screen.getByRole('option', { name: 'Argentina' })).toHaveAttribute(
      'data-track',
      'profile.data.option.ar',
    );
  });

  it('keeps the filtered options while the list fades out, and then removes them', async () => {
    const user = userEvent.setup();
    render(<Harness />);
    await user.click(field());
    await user.keyboard('jap');
    await user.keyboard('{Escape}');

    const fading = screen.getAllByRole('option', { hidden: true });
    expect(fading.map((option) => option.textContent)).toEqual(['Japón']);
    expect(field()).not.toHaveAttribute('aria-activedescendant');
    await waitFor(() =>
      expect(screen.queryByRole('option', { hidden: true })).not.toBeInTheDocument(),
    );
  });

  it('filters without accents or case and picks with a click', async () => {
    const onChange = vi.fn();
    const user = userEvent.setup();
    render(<Harness onChange={onChange} />);

    await user.click(field());
    await user.keyboard('JAPON');
    await user.click(field());
    expect(labels()).toEqual(['Japón']);
    await user.click(screen.getByRole('option', { name: 'Japón' }));

    expect(onChange).toHaveBeenCalledWith('JP');
    expect(field()).toHaveValue('Japón');
    expect(field()).toHaveFocus();
    expect(field()).toHaveAttribute('aria-expanded', 'false');
  });

  it('shows the text cursor only while searching', async () => {
    render(<Harness />);
    expect(field()).toHaveClass('caret-transparent');
    await userEvent.click(field());
    expect(field()).not.toHaveClass('caret-transparent');
    await userEvent.click(screen.getByRole('option', { name: 'España' }));
    expect(field()).toHaveFocus();
    expect(field()).toHaveClass('caret-transparent');
    await userEvent.keyboard('j');
    expect(field()).not.toHaveClass('caret-transparent');
  });

  it('starts a new search when typing over the selected option', async () => {
    const user = userEvent.setup();
    render(<Harness />);

    await user.tab();
    expect(field()).toHaveAttribute('aria-expanded', 'false');
    await user.keyboard('es');

    expect(field()).toHaveValue('es');
    expect(labels()).toEqual(['España']);
  });

  it('says when nothing matches and keeps the option on the way out', async () => {
    const onChange = vi.fn();
    const user = userEvent.setup();
    render(<Harness onChange={onChange} />);

    await user.click(field());
    await user.keyboard('zzz');
    expect(screen.getByRole('status')).toHaveTextContent('No country found');
    await user.keyboard('{ArrowDown}{Enter}{Tab}');

    expect(onChange).not.toHaveBeenCalled();
    expect(field()).toHaveValue('Argentina');
  });

  it.each(['{ArrowDown}', '{ArrowUp}', '{Enter}'])(
    'opens on the selected option with %s',
    async (key) => {
      const user = userEvent.setup();
      render(<Harness value="ES" />);

      await user.tab();
      await user.keyboard(key);

      expect(field()).toHaveAttribute('aria-activedescendant', 'country-option-1');
    },
  );

  it('picks with the keyboard, and does not report the same option again', async () => {
    const onChange = vi.fn();
    const user = userEvent.setup();
    render(<Harness onChange={onChange} />);

    await user.tab();
    await user.keyboard('{Enter}{Enter}');
    expect(onChange).not.toHaveBeenCalled();
    await user.keyboard('{ArrowDown}{ArrowDown}{ArrowDown}{ArrowDown}{ArrowUp}{Enter}');

    expect(onChange).toHaveBeenCalledWith('ES');
  });

  it('highlights the option under the pointer', async () => {
    const user = userEvent.setup();
    render(<Harness />);

    await user.click(field());
    await user.hover(screen.getByRole('option', { name: 'España' }));

    expect(field()).toHaveAttribute('aria-activedescendant', 'country-option-1');
  });

  it('closes when the field is tapped again or outside, but not while correcting the search', async () => {
    render(
      <>
        <Harness />
        <p>Outside</p>
      </>,
    );
    await userEvent.click(field());
    await userEvent.click(field());
    expect(field()).toHaveAttribute('aria-expanded', 'false');
    await userEvent.click(field());
    await userEvent.keyboard('esp');
    await userEvent.click(field());
    expect(field()).toHaveValue('esp');
    expect(field()).toHaveAttribute('aria-expanded', 'true');
    fireEvent.pointerDown(screen.getByText('Outside'));
    expect(field()).toHaveAttribute('aria-expanded', 'false');
    expect(field()).toHaveValue('Argentina');
  });

  it('closes only the list with Escape, and leaves the next Escape to the overlay', async () => {
    const closeOverlay = vi.fn();
    const user = userEvent.setup();
    document.addEventListener('keydown', closeOverlay);
    render(<Harness />);

    await user.click(field());
    await user.keyboard('{Escape}');
    expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
    expect(closeOverlay).not.toHaveBeenCalled();

    await user.keyboard('{Escape}');
    expect(closeOverlay).toHaveBeenCalledTimes(1);
    document.removeEventListener('keydown', closeOverlay);
  });

  it('keeps the panel in view when the phone keyboard opens', () => {
    const scrollIntoView = vi.fn();
    const viewport = new EventTarget();
    Element.prototype.scrollIntoView = scrollIntoView;
    vi.stubGlobal('visualViewport', viewport);
    render(<Harness />);

    fireEvent.click(field());
    const panel = screen.getByRole('listbox').parentElement;
    expect(scrollIntoView.mock.contexts).toContain(panel);
    scrollIntoView.mockClear();
    viewport.dispatchEvent(new Event('resize'));
    expect(scrollIntoView.mock.contexts).toEqual([panel]);

    fireEvent.blur(field());
    scrollIntoView.mockClear();
    viewport.dispatchEvent(new Event('resize'));
    expect(scrollIntoView).not.toHaveBeenCalled();
  });

  it('shows the placeholder, or the first option without one', () => {
    const { rerender } = render(<Harness key="a" value="" placeholder="Pick a country" />);
    expect(field()).toHaveValue('');
    expect(field()).toHaveAttribute('placeholder', 'Pick a country');
    fireEvent.click(field());
    expect(field()).toHaveAttribute('aria-activedescendant', 'country-option-0');

    rerender(<Harness key="b" value="" />);
    expect(field()).toHaveValue('Argentina');
  });

  it('shows the hint or the error, and submits through a hidden input', () => {
    const { rerender, container } = render(
      <Harness hint="Where you live" name="country" rounded />,
    );
    expect(field()).toHaveAccessibleDescription('Where you live');
    expect(container.querySelector('input[type="hidden"]')).toHaveAttribute('value', 'AR');

    rerender(<Harness error="Pick one" required disabled />);
    expect(field()).toHaveAttribute('aria-invalid', 'true');
    expect(field()).toBeRequired();
    expect(field()).toBeDisabled();
  });

  it('works without an id and with no options', () => {
    render(
      <SearchDropdown
        label="Country"
        options={[]}
        value=""
        searchPlaceholder="Type to search"
        emptyText="No country found"
        onChange={vi.fn()}
      />,
    );
    fireEvent.click(field());

    expect(field()).not.toHaveAttribute('data-testid');
    expect(screen.getByRole('status')).toHaveTextContent('No country found');
  });
});
