import { preWeddingPhotos, type PreWeddingPhoto } from '../../data/site';
import { Carousel } from '../primitives/Carousel';
import { CouplePhoto } from '../primitives/CouplePhoto';
import { Reveal } from '../primitives/Reveal';

function PreWeddingCard({ photo, index, total }: { photo: PreWeddingPhoto; index: number; total: number }) {
  return (
    <figure className="flex flex-col h-full">
      <CouplePhoto
        src={photo.url}
        alt={photo.alt}
        slotLabel={photo.slot}
        aspect="4 / 5"
        className="rounded-card shadow-card"
      />
      <figcaption className="mt-4 flex items-baseline justify-between gap-4">
        <span className="text-eyebrow uppercase text-ink-muted">{photo.slot}</span>
        <span className="text-eyebrow uppercase text-ink-muted tabular-nums">
          {String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
        </span>
      </figcaption>
    </figure>
  );
}

export function PreWedding() {
  return (
    <section
      id="pre-wedding"
      aria-labelledby="pre-wedding-heading"
      className="bg-cream text-ink py-[var(--space-section)]"
    >
      <div className="max-w-editorial mx-auto px-5 md:px-10">
        <Reveal>
          <p className="text-eyebrow uppercase text-ink-muted mb-4">Pré-Wedding</p>
        </Reveal>
        <Reveal delay={0.05}>
          <h2
            id="pre-wedding-heading"
            className="font-display text-display-lg tracking-tight max-w-editorial"
          >
            Imagens que antecipam o dia.
          </h2>
        </Reveal>
        <Reveal delay={0.12} className="mt-6 md:mt-8">
          <p className="text-ink-soft text-lg leading-relaxed max-w-measure">
            Alguns registros para guardar a atmosfera desse caminho até o casamento.
          </p>
        </Reveal>
      </div>

      <div className="mt-12 md:mt-16">
        <Carousel
          items={preWeddingPhotos}
          ariaLabel="Pré-Wedding — registros do caminho até o casamento"
          progressMode="numbers"
          peek="lg"
          getKey={(p) => p.slot}
          getLabel={(p) => p.slot}
          renderCard={(photo, i) => (
            <PreWeddingCard photo={photo} index={i} total={preWeddingPhotos.length} />
          )}
        />
      </div>
    </section>
  );
}
