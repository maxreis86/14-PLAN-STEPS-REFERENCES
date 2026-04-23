import { padrinhoGroups, type PadrinhoGroup } from '../../data/site';
import { Carousel } from '../primitives/Carousel';
import { Reveal } from '../primitives/Reveal';

function PadrinhoCard({ group, index, total }: { group: PadrinhoGroup; index: number; total: number }) {
  return (
    <article className="flex flex-col h-full bg-paper border border-ink/10 rounded-card shadow-card p-7 md:p-10">
      <p className="text-eyebrow uppercase text-ink-muted">
        {group.label} · {String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
      </p>
      <h3 className="mt-4 font-display text-3xl md:text-[2.25rem] leading-tight tracking-tight">
        {group.heading}
      </h3>
      {group.note ? (
        <p className="mt-4 text-ink-soft leading-relaxed max-w-measure">{group.note}</p>
      ) : null}
      <ul className="mt-7 grid gap-x-8 gap-y-3 sm:grid-cols-2 content-start">
        {group.names.map((name) => (
          <li
            key={name}
            className="flex items-baseline gap-3 font-display text-lg md:text-xl text-ink"
          >
            <span aria-hidden="true" className="h-[1px] w-4 bg-ember translate-y-[-4px]" />
            <span>{name}</span>
          </li>
        ))}
      </ul>
    </article>
  );
}

export function Padrinhos() {
  return (
    <section
      id="padrinhos"
      aria-labelledby="padrinhos-heading"
      className="bg-paper-warm text-ink py-[var(--space-section)]"
    >
      <div className="max-w-editorial mx-auto px-5 md:px-10">
        <Reveal>
          <p className="text-eyebrow uppercase text-ink-muted mb-4">Padrinhos e Madrinhas</p>
        </Reveal>
        <Reveal delay={0.05}>
          <h2
            id="padrinhos-heading"
            className="font-display text-display-lg tracking-tight max-w-editorial"
          >
            Quem caminha com a gente.
          </h2>
        </Reveal>
        <Reveal delay={0.12} className="mt-6 md:mt-8">
          <p className="text-ink-soft text-lg leading-relaxed max-w-measure">
            Pessoas queridas que caminham conosco e terão um lugar especial nesse dia.
          </p>
        </Reveal>
      </div>

      <div className="mt-12 md:mt-16">
        <Carousel
          items={padrinhoGroups}
          ariaLabel="Padrinhos, madrinhas e família no altar"
          progressMode="named"
          peek="lg"
          getKey={(g) => g.id}
          getLabel={(g) => g.label}
          renderCard={(group, i) => (
            <PadrinhoCard group={group} index={i} total={padrinhoGroups.length} />
          )}
        />
      </div>
    </section>
  );
}
