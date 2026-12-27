import { Carousel } from '@components';
import { fireEvent, render, screen } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import { renderToString } from 'react-dom/server';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

const setup = (props: Partial<Parameters<typeof Carousel>[0]> = {}) =>
  render(
    <Carousel label="Featured recipes" previousLabel="Previous" nextLabel="Next" {...props}>
      <p>Lemon loaf</p>
      <p>Carrot cake</p>
      <p>Scones</p>
    </Carousel>,
  );

const getTrack = () => {
  const track = screen.getByRole('region').querySelector<HTMLElement>('[data-carousel-track]');
  if (!track) {
    throw new Error('Carousel track not found');
  }

  return track;
};

const layout = (scrollLeft: number) => {
  const track = getTrack();
  Object.defineProperties(track, {
    scrollWidth: { configurable: true, value: 900 },
    clientWidth: { configurable: true, value: 300 },
    scrollLeft: { configurable: true, value: scrollLeft, writable: true },
  });
  screen.getAllByRole('group', { name: /\/ 3$/ }).forEach((slide, index) => {
    Object.defineProperty(slide, 'offsetLeft', { configurable: true, value: 4 + index * 300 });
  });
  track.scrollBy = vi.fn();
  track.scrollTo = vi.fn();
  fireEvent.scroll(track);

  return track;
};

const mockMatchMedia = (reduced: boolean) => {
  window.matchMedia = vi.fn().mockImplementation((query: string) => ({
    matches: reduced && query.includes('reduce'),
    media: query,
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
  }));
};

describe('Carousel', () => {
  const original = window.matchMedia;
  beforeEach(() => mockMatchMedia(false));
  afterEach(() => {
    window.matchMedia = original;
  });

  it('renders a labelled carousel with one named slide per child', () => {
    setup();
    const carousel = screen.getByRole('region', { name: 'Featured recipes' });
    expect(carousel).not.toHaveAttribute('aria-roledescription');
    const slides = screen.getAllByRole('group', { name: /\/ 3$/ });
    expect(slides).toHaveLength(3);
    expect(slides[0]).toHaveAccessibleName('1 / 3');
  });

  it('pages with the buttons below the cards and disables them at the edges', async () => {
    const user = userEvent.setup();
    setup({ buttonIds: { previous: 'carousel-previous', next: 'carousel-next' } });
    const track = layout(0);

    const previous = screen.getByRole('button', { name: 'Previous' });
    const next = screen.getByRole('button', { name: 'Next' });
    expect(previous).toBeDisabled();
    expect(next).toBeEnabled();
    expect(next).toHaveAttribute('id', 'carousel-next');
    expect(track.compareDocumentPosition(next) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();

    await user.click(next);
    expect(track.scrollBy).toHaveBeenCalledWith({ left: 270, behavior: 'smooth' });

    layout(600);
    expect(next).toBeDisabled();
    await user.click(previous);
    expect(track.scrollBy).toHaveBeenLastCalledWith({ left: -270, behavior: 'smooth' });
  });

  it('marks the current card in the indicators and jumps to the chosen one', async () => {
    const user = userEvent.setup();
    setup({ indicatorsLabel: 'Choose a recipe', goToLabel: (index) => `Recipe ${index + 1}` });
    const track = layout(0);

    const group = screen.getByRole('group', { name: 'Choose a recipe' });
    expect(group).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Recipe 1' })).toHaveAttribute(
      'aria-current',
      'true',
    );

    await user.click(screen.getByRole('button', { name: 'Recipe 2' }));
    expect(track.scrollTo).toHaveBeenCalledWith({ left: 300, behavior: 'smooth' });

    layout(290);
    expect(screen.getByRole('button', { name: 'Recipe 2' })).toHaveAttribute(
      'aria-current',
      'true',
    );
    expect(screen.getByRole('button', { name: 'Recipe 1' })).not.toHaveAttribute('aria-current');

    layout(600);
    expect(screen.getByRole('button', { name: 'Recipe 3' })).toHaveAttribute(
      'aria-current',
      'true',
    );
  });

  it('counts the slides instead of dots and follows the scroll', () => {
    setup({ indicatorStyle: 'counter' });
    layout(0);

    expect(screen.queryByRole('button', { name: 'Go to slide 1' })).not.toBeInTheDocument();
    expect(screen.getByText('01')).toBeInTheDocument();
    expect(screen.getByText('1 / 3', { selector: '.sr-only' })).toBeInTheDocument();

    layout(600);
    expect(screen.getByText('03')).toBeInTheDocument();
    expect(screen.getByText('3 / 3', { selector: '.sr-only' })).toBeInTheDocument();
  });

  it('can hide the indicators', () => {
    setup({ indicators: false });
    expect(screen.queryByRole('button', { name: 'Go to slide 1' })).not.toBeInTheDocument();
  });

  it('jumps without animation when reduced motion is preferred', async () => {
    mockMatchMedia(true);
    const user = userEvent.setup();
    setup({ slideLabel: (index, total) => `Recipe ${index + 1} of ${total}`, className: 'custom' });
    const track = getTrack();
    track.scrollBy = vi.fn();
    track.scrollTo = vi.fn();
    Object.defineProperties(track, {
      scrollWidth: { configurable: true, value: 900 },
      clientWidth: { configurable: true, value: 300 },
    });
    fireEvent.scroll(track);
    await user.click(screen.getByRole('button', { name: 'Next' }));
    expect(track.scrollBy).toHaveBeenCalledWith({ left: 270, behavior: 'auto' });
    await user.click(screen.getByRole('button', { name: 'Go to slide 3' }));
    expect(track.scrollTo).toHaveBeenCalledWith(expect.objectContaining({ behavior: 'auto' }));
    expect(screen.getByRole('group', { name: 'Recipe 2 of 3' })).toBeInTheDocument();
    expect(screen.getByRole('region')).toHaveClass('custom');
  });

  it('shows an optional header above the cards', () => {
    setup({ header: <h2>Recipes</h2> });
    expect(screen.getByRole('heading', { name: 'Recipes' })).toBeInTheDocument();
  });

  it('can hide the buttons and keep only the indicators', () => {
    setup({ buttons: false });
    layout(0);
    expect(screen.queryByRole('button', { name: 'Next' })).not.toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Go to slide 1' })).toBeInTheDocument();
  });

  it('groups buttons and indicators when they share a side', () => {
    setup({ buttonsPosition: 'end', indicatorsPosition: 'end' });
    layout(0);
    const slot = screen.getByRole('button', { name: 'Next' }).parentElement;
    expect(slot).toHaveClass('col-start-3', 'justify-end');
    expect(slot).toContainElement(screen.getByRole('button', { name: 'Go to slide 2' }));
  });

  it('places buttons and indicators on different sides of the same row', () => {
    setup({ buttonsPosition: 'end', indicatorsPosition: 'start' });
    layout(0);
    expect(screen.getByRole('button', { name: 'Previous' }).parentElement).toHaveClass(
      'col-start-3',
      'row-start-1',
    );
    expect(
      screen.getByRole('button', { name: 'Go to slide 1' }).closest('[class*="col-start"]'),
    ).toHaveClass('col-start-1', 'row-start-1');
  });

  it('hides the controls while every card fits', () => {
    setup();
    expect(screen.queryAllByRole('button')).toHaveLength(0);
    const track = layout(0);
    expect(screen.getByRole('button', { name: 'Next' })).toBeInTheDocument();
    Object.defineProperty(track, 'scrollWidth', { configurable: true, value: 300 });
    fireEvent.scroll(track);
    expect(screen.queryAllByRole('button')).toHaveLength(0);
  });

  it('lets the keyboard reach the track only while it scrolls', () => {
    setup({ buttons: false, indicators: false });
    const track = layout(0);
    expect(track).toHaveAttribute('tabindex', '0');
    Object.defineProperty(track, 'scrollWidth', { configurable: true, value: 300 });
    fireEvent.scroll(track);
    expect(track).not.toHaveAttribute('tabindex');
  });

  it('keeps the track focusable in the server render, before it can measure', () => {
    const html = renderToString(
      <Carousel
        label="Featured recipes"
        previousLabel="Previous"
        nextLabel="Next"
        buttons={false}
        indicators={false}
      >
        <p>One</p>
        <p>Two</p>
      </Carousel>,
    );
    expect(html).toContain('tabindex="0"');
  });

  it('renders no controls when both are off', () => {
    setup({ buttons: false, indicators: false });
    expect(screen.queryAllByRole('button')).toHaveLength(0);
  });

  it('puts the buttons on the sides and hides the one with nothing left to see', () => {
    setup({ buttonsPosition: 'sides', indicators: false });
    expect(screen.queryByRole('button', { name: 'Next' })).toBeNull();

    const track = layout(0);
    const previous = screen.getByRole('button', { name: 'Previous' });
    const next = screen.getByRole('button', { name: 'Next' });
    expect(previous).toHaveClass('invisible');
    expect(next).not.toHaveClass('invisible');
    fireEvent.click(next);
    expect(track.scrollBy).toHaveBeenCalledWith({ left: 270, behavior: 'smooth' });

    layout(300);
    expect(previous).not.toHaveClass('invisible');
    fireEvent.click(previous);
    expect(track.scrollBy).toHaveBeenCalledWith({ left: -270, behavior: 'smooth' });
  });

  it('should let the page choose the color of the side chevrons', () => {
    setup({ buttonsPosition: 'sides', indicators: false });
    layout(0);
    const next = screen.getByRole('button', { name: 'Next' });

    expect(next).toHaveClass('text-[var(--carousel-buttons-color,var(--text-link))]');
    expect(next).not.toHaveClass('text-(--btn-secondary-text)');
  });

  it('fades only the sides that hide more cards, and nothing without side buttons', () => {
    const { unmount } = setup({ buttonsPosition: 'sides' });
    const track = layout(0);
    expect(track).toHaveClass('mask-r-to-100%', 'has-focus-visible:mask-none');
    expect(track).not.toHaveClass('mask-l-to-100%');
    layout(300);
    expect(track).toHaveClass('mask-r-to-100%', 'mask-l-to-100%');
    layout(600);
    expect(track).toHaveClass('mask-l-to-100%');
    expect(track).not.toHaveClass('mask-r-to-100%');
    unmount();

    setup();
    expect(layout(300).className).not.toContain('mask-');
  });

  it('keeps the indicators below when the buttons go on the sides', () => {
    setup({ buttonsPosition: 'sides' });
    layout(0);
    expect(screen.getByRole('button', { name: 'Go to slide 2' })).toBeInTheDocument();
    expect(screen.getAllByRole('button', { name: 'Next' })).toHaveLength(1);
  });

  it('moves the focus to the track when the focused side button hides', () => {
    setup({ buttonsPosition: 'sides' });
    layout(0);
    screen.getByRole('button', { name: 'Next' }).focus();
    const track = layout(600);
    expect(track).toHaveFocus();
  });
});
