import { useHorizontalScroll } from '@hooks';
import { cn, idAttributes } from '@utils';
import {
  Children,
  forwardRef,
  useLayoutEffect,
  useRef,
  useState,
  type HTMLAttributes,
  type ReactNode,
} from 'react';
import { Button } from '@components/atoms/Button';
import { iconStyles } from '@components/atoms/Icon/Icon.styles';
import { ChevronLeftIcon, ChevronRightIcon } from '@components/atoms/Icons';
import { RichText } from '@components/atoms/RichText';
import {
  carouselButtonStyles,
  carouselChevronStyles,
  carouselControlsStyles,
  carouselCounterCurrentStyles,
  carouselCounterStyles,
  carouselDotStyles,
  carouselFadeStyles,
  carouselIndicatorsStyles,
  carouselIndicatorStyles,
  carouselSideButtonStyles,
  carouselSideChevronStyles,
  carouselSlideStyles,
  carouselSlideWidthStyles,
  carouselSlotStyles,
  carouselStyles,
  carouselTrackStyles,
  carouselViewportStyles,
} from './Carousel.styles';

export type CarouselControlPosition = 'start' | 'center' | 'end';

export type CarouselButtonsPosition = CarouselControlPosition | 'sides';

export type CarouselIndicatorStyle = 'dots' | 'counter';

export type CarouselProps = Omit<HTMLAttributes<HTMLElement>, 'children'> & {
  label: string;
  children: ReactNode;
  previousLabel: string;
  nextLabel: string;
  slideLabel?: (index: number, total: number) => string;
  goToLabel?: (index: number, total: number) => string;
  indicatorsLabel?: string;
  indicators?: boolean;
  indicatorStyle?: CarouselIndicatorStyle;
  indicatorsPosition?: CarouselControlPosition;
  buttons?: boolean;
  buttonsPosition?: CarouselButtonsPosition;
  header?: ReactNode;
  slideClassName?: string;
  buttonIds?: { previous?: string; next?: string; indicator?: (index: number) => string };
  buttonTracks?: { previous?: string; next?: string; indicator?: (index: number) => string };
};

export const Carousel = forwardRef<HTMLElement, CarouselProps>(
  (
    {
      label,
      children,
      previousLabel,
      nextLabel,
      slideLabel = (index, total) => `${index + 1} / ${total}`,
      goToLabel = (index) => `Go to slide ${index + 1}`,
      indicatorsLabel,
      indicators = true,
      indicatorStyle = 'dots',
      indicatorsPosition = 'center',
      buttons = true,
      buttonsPosition = 'center',
      header,
      slideClassName,
      buttonIds = {},
      buttonTracks = {},
      className,
      ...props
    },
    ref,
  ) => {
    const previousRef = useRef<HTMLButtonElement>(null);
    const nextRef = useRef<HTMLButtonElement>(null);
    const slideRefs = useRef<Array<HTMLDivElement | null>>([]);
    const [active, setActive] = useState(0);
    const [measured, setMeasured] = useState(false);
    const slides = Children.toArray(children);

    const offsetOf = (index: number) =>
      (slideRefs.current[index]?.offsetLeft ?? 0) - (slideRefs.current[0]?.offsetLeft ?? 0);

    const {
      ref: trackRef,
      edges,
      update,
      scrollByPage,
      scrollToOffset,
    } = useHorizontalScroll((track, { end: atEnd }) => {
      const max = track.scrollWidth - track.clientWidth;
      const offsets = slideRefs.current.map((slide) =>
        slide ? slide.offsetLeft - (slideRefs.current[0]?.offsetLeft ?? 0) : 0,
      );
      const nearest = offsets.reduce(
        (best, offset, index) =>
          Math.abs(offset - track.scrollLeft) < Math.abs((offsets[best] ?? 0) - track.scrollLeft)
            ? index
            : best,
        0,
      );
      setActive(atEnd && max > 0 ? offsets.length - 1 : nearest);
      setMeasured(true);
    });

    const onSides = buttonsPosition === 'sides';

    useLayoutEffect(() => {
      const hiding = [edges.start && previousRef.current, edges.end && nextRef.current];

      if (onSides && hiding.some((side) => side && side === document.activeElement)) {
        trackRef.current?.focus({ preventScroll: true });
      }
    }, [edges.start, edges.end, onSides, trackRef]);

    const goTo = (index: number) => scrollToOffset(offsetOf(index));

    const scrollable = !(edges.start && edges.end);
    const trackTabIndex = scrollable || !measured ? 0 : undefined;
    const showButtons = buttons && scrollable;
    const showIndicators = indicators && slides.length > 1 && scrollable;
    const showSides = showButtons && onSides;
    const rowPosition = showButtons && !onSides ? buttonsPosition : null;
    const together = showIndicators && rowPosition === indicatorsPosition;

    const button = (direction: 1 | -1) => {
      const Chevron = direction < 0 ? ChevronLeftIcon : ChevronRightIcon;

      return (
        <Button
          id={direction < 0 ? buttonIds.previous : buttonIds.next}
          data-track={direction < 0 ? buttonTracks.previous : buttonTracks.next}
          type="button"
          variant="primary"
          size="icon"
          className={carouselButtonStyles}
          aria-label={direction < 0 ? previousLabel : nextLabel}
          disabled={direction < 0 ? edges.start : edges.end}
          onClick={() => scrollByPage(direction)}
        >
          <Chevron className={iconStyles({ className: carouselChevronStyles })} />
        </Button>
      );
    };

    const sideButton = (direction: 1 | -1) => {
      const Chevron = direction < 0 ? ChevronLeftIcon : ChevronRightIcon;

      return (
        <Button
          ref={direction < 0 ? previousRef : nextRef}
          id={direction < 0 ? buttonIds.previous : buttonIds.next}
          data-track={direction < 0 ? buttonTracks.previous : buttonTracks.next}
          type="button"
          variant="secondary"
          size="icon"
          className={carouselSideButtonStyles({
            side: direction < 0 ? 'start' : 'end',
            hidden: direction < 0 ? edges.start : edges.end,
          })}
          aria-label={direction < 0 ? previousLabel : nextLabel}
          onClick={() => scrollByPage(direction)}
        >
          <Chevron className={iconStyles({ className: carouselSideChevronStyles })} />
        </Button>
      );
    };

    const pad = (value: number) => String(value).padStart(2, '0');

    const counter = (
      <RichText as="p" variant="s4" aria-live="polite" className={carouselCounterStyles}>
        <span aria-hidden="true">
          <span className={carouselCounterCurrentStyles}>{pad(active + 1)}</span> /{' '}
          {pad(slides.length)}
        </span>
        <span className="sr-only">{slideLabel(active, slides.length)}</span>
      </RichText>
    );

    const dots =
      indicatorStyle === 'counter' ? (
        counter
      ) : (
        <div role="group" aria-label={indicatorsLabel} className={carouselIndicatorsStyles}>
          {slides.map((_, index) => (
            <button
              key={index}
              {...idAttributes(buttonIds.indicator?.(index), buttonTracks.indicator?.(index))}
              type="button"
              aria-label={goToLabel(index, slides.length)}
              aria-current={index === active ? 'true' : undefined}
              className={carouselIndicatorStyles}
              onClick={() => goTo(index)}
            >
              <span
                aria-hidden="true"
                className={carouselDotStyles({ active: index === active })}
              />
            </button>
          ))}
        </div>
      );

    return (
      <section ref={ref} aria-label={label} className={cn(carouselStyles, className)} {...props}>
        {header}
        <div className={carouselViewportStyles}>
          {showSides && sideButton(-1)}
          <div
            ref={trackRef}
            className={cn(
              carouselTrackStyles,
              carouselFadeStyles({
                start: showSides && !edges.start,
                end: showSides && !edges.end,
              }),
            )}
            data-carousel-track=""
            tabIndex={trackTabIndex}
            onScroll={update}
          >
            {slides.map((slide, index) => (
              <div
                key={index}
                ref={(node) => {
                  slideRefs.current[index] = node;
                }}
                role="group"
                aria-label={slideLabel(index, slides.length)}
                className={cn(carouselSlideStyles, carouselSlideWidthStyles, slideClassName)}
              >
                {slide}
              </div>
            ))}
          </div>
          {showSides && sideButton(1)}
        </div>
        {(rowPosition || showIndicators) && (
          <div className={carouselControlsStyles}>
            {together ? (
              <div className={carouselSlotStyles({ position: indicatorsPosition })}>
                {button(-1)}
                {dots}
                {button(1)}
              </div>
            ) : (
              <>
                {rowPosition && (
                  <div className={carouselSlotStyles({ position: rowPosition })}>
                    {button(-1)}
                    {button(1)}
                  </div>
                )}
                {showIndicators && (
                  <div className={carouselSlotStyles({ position: indicatorsPosition })}>{dots}</div>
                )}
              </>
            )}
          </div>
        )}
      </section>
    );
  },
);

Carousel.displayName = 'Carousel';
