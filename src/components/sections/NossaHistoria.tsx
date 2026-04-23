import { storyChapters, type StoryChapter } from '../../data/site';
import { Carousel } from '../primitives/Carousel';
import { CouplePhoto } from '../primitives/CouplePhoto';
import { Reveal } from '../primitives/Reveal';

function StoryCard({ chapter, index, total }: { chapter: StoryChapter; index: number; total: number }) {
  return (
    <article className="flex flex-col h-full bg-paper border border-ink/10 rounded-card overflow-hidden shadow-card">
      <CouplePhoto
        src={chapter.photoUrl}
        alt={chapter.imageAlt}
        slotLabel={`Capítulo ${chapter.number} — ${chapter.title}`}
        aspect="4 / 5"
      />
      <div className="flex-1 p-6 md:p-7 flex flex-col gap-3">
        <p className="text-eyebrow uppercase text-ink-muted">
          Capítulo {chapter.number} · {String(index + 1).padStart(2, '0')} de {String(total).padStart(2, '0')}
        </p>
        <h3 className="font-display text-2xl md:text-[1.75rem] leading-tight tracking-tight">
          {chapter.title}
        </h3>
        <p className="text-ink-soft leading-relaxed">{chapter.paragraph}</p>
      </div>
    </article>
  );
}

export function NossaHistoria() {
  return (
    <section
      id="historia"
      aria-labelledby="historia-heading"
      className="bg-paper text-ink py-[var(--space-section)]"
    >
      <div className="max-w-editorial mx-auto px-5 md:px-10">
        <Reveal>
          <p className="text-eyebrow uppercase text-ink-muted mb-4">Nossa História</p>
        </Reveal>
        <Reveal delay={0.05}>
          <h2
            id="historia-heading"
            className="font-display text-display-lg tracking-tight max-w-editorial"
          >
            Capítulos de Brida e Max.
          </h2>
        </Reveal>
        <Reveal delay={0.12} className="mt-6 md:mt-8">
          <p className="text-ink-soft text-lg leading-relaxed max-w-measure">
            Antes do grande dia, existe uma história feita de encontros, palco, viagens e escolhas
            vividas com carinho.
          </p>
        </Reveal>
      </div>

      <div className="mt-12 md:mt-16">
        <Carousel
          items={storyChapters}
          ariaLabel="Nossa História — capítulos de Brida e Max"
          progressMode="named"
          peek="lg"
          getKey={(c) => c.number}
          getLabel={(c) => c.title}
          renderCard={(chapter, i) => (
            <StoryCard chapter={chapter} index={i} total={storyChapters.length} />
          )}
        />
      </div>
    </section>
  );
}
