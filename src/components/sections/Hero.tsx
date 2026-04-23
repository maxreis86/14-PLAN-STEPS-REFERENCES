import { couplePhotos, event } from '../../data/site';
import { Button } from '../primitives/Button';
import { EventFacts } from '../primitives/EventFacts';
import { Reveal } from '../primitives/Reveal';

const heroPhoto = couplePhotos[0];

export function Hero() {
  return (
    <section
      id="inicio"
      aria-labelledby="inicio-heading"
      className="relative bg-paper text-ink overflow-hidden"
      style={{ minHeight: 'calc(100svh)' }}
    >
      <div className="relative grid grid-cols-1 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] min-h-[100svh]">
        <div className="order-2 lg:order-1 flex flex-col justify-end px-5 md:px-10 lg:px-16 pt-10 pb-24 lg:pb-28 lg:pt-[calc(var(--nav-h)+2rem)]">
          <Reveal>
            <p className="text-eyebrow uppercase text-ink-muted mb-6 lg:mb-8">
              {event.city} · 06 de dezembro de 2026
            </p>
          </Reveal>
          <Reveal delay={0.08}>
            <h1
              id="inicio-heading"
              className="font-display text-display-xl leading-[0.9] tracking-tight text-ink"
            >
              <span className="block">Brida</span>
              <span className="block pl-[0.9ch] italic text-ink-soft">e Max</span>
            </h1>
          </Reveal>
          <Reveal delay={0.2} className="mt-8 lg:mt-10 max-w-measure">
            <p className="text-lg md:text-xl text-ink-soft leading-relaxed">
              Vamos celebrar esse dia ao lado das pessoas que fazem parte da nossa história.
            </p>
          </Reveal>
          <Reveal delay={0.3} className="mt-8">
            <EventFacts layout="inline" />
          </Reveal>
          <Reveal delay={0.4} className="mt-10 flex flex-wrap gap-4">
            <Button as="a" href="#confirmar-presenca" size="lg" variant="primary">
              Confirmar Presença
            </Button>
            <Button as="a" href="#presentes" size="lg" variant="secondary">
              Ver Lista de Presentes
            </Button>
          </Reveal>
        </div>

        <div className="order-1 lg:order-2 relative lg:min-h-[100svh]">
          <Reveal className="absolute inset-0">
            <div className="relative h-[58vh] sm:h-[62vh] lg:h-full w-full overflow-hidden">
              <img
                src={heroPhoto.url}
                alt="Brida e Max juntos, em momento do cotidiano."
                className="absolute inset-0 h-full w-full object-cover object-[60%_30%]"
                loading="eager"
                fetchPriority="high"
              />
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background:
                    'linear-gradient(180deg, rgba(247,243,236,0) 0%, rgba(247,243,236,0) 55%, rgba(247,243,236,0.55) 100%), linear-gradient(90deg, rgba(247,243,236,0.55) 0%, rgba(247,243,236,0) 35%)',
                }}
                aria-hidden="true"
              />
            </div>
          </Reveal>
        </div>
      </div>

      <a
        href="#historia"
        className="group absolute left-0 right-0 bottom-0 pointer-events-auto px-5 md:px-10 lg:px-16 pb-6 lg:pb-8 focus-visible:outline-none"
        aria-label="Rolar para Nossa História"
      >
        <div className="mx-auto max-w-editorial flex items-end justify-between gap-6">
          <div className="flex items-center gap-3">
            <span className="text-eyebrow uppercase text-ink-muted group-hover:text-ink transition-colors duration-[var(--dur-fast)] ease-editorial">
              A seguir · Nossa História
            </span>
            <span
              aria-hidden="true"
              className="inline-block translate-y-[1px] text-ink-muted group-hover:text-ink group-hover:translate-y-[3px] transition-all duration-[var(--dur-fast)] ease-editorial"
            >
              ↓
            </span>
          </div>
          <div
            aria-hidden="true"
            className="hidden sm:block h-3 w-48 rounded-t-card bg-ink/10 translate-y-[1px]"
            title="Prévia do próximo cartão"
          />
        </div>
      </a>
    </section>
  );
}
