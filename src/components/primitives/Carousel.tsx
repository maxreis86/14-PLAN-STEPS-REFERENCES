import { useId, type ReactNode } from 'react';
import { useCarousel } from '../../hooks/useCarousel';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import type { CarouselPeek, CarouselProgressMode } from '../../types/site';
import { CarouselArrows } from './CarouselArrows';
import { CarouselProgress } from './CarouselProgress';

interface CarouselProps<T> {
  items: T[];
  ariaLabel: string;
  renderCard: (item: T, index: number) => ReactNode;
  getKey?: (item: T, index: number) => string;
  getLabel?: (item: T, index: number) => string;
  progressMode?: CarouselProgressMode;
  peek?: CarouselPeek;
  header?: ReactNode;
}

export function Carousel<T>({
  items,
  ariaLabel,
  renderCard,
  getKey,
  getLabel,
  progressMode = 'dots',
  peek = 'md',
  header,
}: CarouselProps<T>) {
  const reduced = useReducedMotion();
  const {
    viewportRef,
    trackRef,
    activeIndex,
    canPrev,
    canNext,
    goTo,
    prev,
    next,
    dragging,
    onKeyDown,
  } = useCarousel({ itemCount: items.length, reducedMotion: reduced });

  const uid = useId();
  const viewportId = `carousel-viewport-${uid}`;

  const labels =
    progressMode === 'named' && getLabel ? items.map((it, i) => getLabel(it, i)) : undefined;

  return (
    <div
      className={['carousel', dragging ? 'carousel--dragging' : ''].join(' ').trim()}
      role="region"
      aria-roledescription="carrossel"
      aria-label={ariaLabel}
    >
      {header || progressMode !== 'named' ? (
        <div className="flex items-center justify-between gap-4 px-5 md:px-10 max-w-editorial mx-auto w-full">
          <div className="flex-1 min-w-0">{header}</div>
          <CarouselArrows onPrev={prev} onNext={next} canPrev={canPrev} canNext={canNext} />
        </div>
      ) : null}

      <div
        ref={viewportRef}
        id={viewportId}
        className="carousel__viewport"
        tabIndex={0}
        onKeyDown={onKeyDown}
        aria-live="off"
      >
        <ul ref={trackRef} className="carousel__track">
          {items.map((item, i) => (
            <li
              key={getKey ? getKey(item, i) : i}
              className={`carousel__card carousel__card--peek-${peek}`}
              aria-roledescription="cartão"
              aria-label={`${i + 1} de ${items.length}${
                getLabel ? ` · ${getLabel(item, i)}` : ''
              }`}
            >
              {renderCard(item, i)}
            </li>
          ))}
        </ul>
      </div>

      <CarouselProgress
        mode={progressMode}
        count={items.length}
        activeIndex={activeIndex}
        onSelect={goTo}
        labels={labels}
        controlsId={viewportId}
        ariaLabel={`Navegar em ${ariaLabel}`}
      />

      {progressMode === 'named' ? (
        <div className="flex justify-end px-5 md:px-10 max-w-editorial mx-auto w-full mt-2">
          <CarouselArrows onPrev={prev} onNext={next} canPrev={canPrev} canNext={canNext} />
        </div>
      ) : null}
    </div>
  );
}
