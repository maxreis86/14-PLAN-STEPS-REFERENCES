interface CarouselArrowsProps {
  onPrev: () => void;
  onNext: () => void;
  canPrev: boolean;
  canNext: boolean;
}

export function CarouselArrows({ onPrev, onNext, canPrev, canNext }: CarouselArrowsProps) {
  return (
    <div className="carousel__arrows" role="group" aria-label="Controles do carrossel">
      <button
        type="button"
        className="carousel__arrow"
        onClick={onPrev}
        aria-label="Cartão anterior"
        aria-disabled={!canPrev}
        disabled={!canPrev}
      >
        <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
          <path
            d="M10 2.5 4.5 8l5.5 5.5"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>
      <button
        type="button"
        className="carousel__arrow"
        onClick={onNext}
        aria-label="Próximo cartão"
        aria-disabled={!canNext}
        disabled={!canNext}
      >
        <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
          <path
            d="M6 2.5 11.5 8 6 13.5"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>
    </div>
  );
}
