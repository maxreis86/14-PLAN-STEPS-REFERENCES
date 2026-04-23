import type { CarouselProgressMode } from '../../types/site';

interface CarouselProgressProps {
  mode: CarouselProgressMode;
  count: number;
  activeIndex: number;
  onSelect: (index: number) => void;
  labels?: string[];
  controlsId: string;
  ariaLabel?: string;
}

export function CarouselProgress({
  mode,
  count,
  activeIndex,
  onSelect,
  labels,
  controlsId,
  ariaLabel = 'Navegação do carrossel',
}: CarouselProgressProps) {
  if (mode === 'named' && labels && labels.length === count) {
    return (
      <div className="carousel__progress" role="tablist" aria-label={ariaLabel}>
        {labels.map((label, i) => {
          const isActive = i === activeIndex;
          return (
            <button
              key={`${label}-${i}`}
              type="button"
              role="tab"
              className="carousel__progress-label"
              aria-current={isActive ? 'true' : undefined}
              aria-selected={isActive}
              aria-controls={controlsId}
              onClick={() => onSelect(i)}
            >
              {label}
            </button>
          );
        })}
      </div>
    );
  }

  return (
    <div className="carousel__progress" role="tablist" aria-label={ariaLabel}>
      {Array.from({ length: count }).map((_, i) => {
        const isActive = i === activeIndex;
        const label =
          mode === 'numbers' ? `Cartão ${i + 1} de ${count}` : `Ir para o cartão ${i + 1}`;
        return (
          <button
            key={i}
            type="button"
            role="tab"
            className="carousel__progress-dot"
            aria-label={label}
            aria-current={isActive ? 'true' : undefined}
            aria-selected={isActive}
            aria-controls={controlsId}
            onClick={() => onSelect(i)}
          />
        );
      })}
    </div>
  );
}
