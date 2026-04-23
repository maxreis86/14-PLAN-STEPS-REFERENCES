import { faqEntries } from '../../data/site';
import { Reveal } from '../primitives/Reveal';

export function Faq() {
  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="bg-paper-warm text-ink py-[var(--space-section)]"
    >
      <div className="max-w-editorial mx-auto px-5 md:px-10">
        <Reveal>
          <p className="text-eyebrow uppercase text-ink-muted mb-4">Perguntas Frequentes</p>
        </Reveal>
        <Reveal delay={0.05}>
          <h2
            id="faq-heading"
            className="font-display text-display-lg tracking-tight max-w-editorial"
          >
            Dúvidas comuns, respondidas com calma.
          </h2>
        </Reveal>
        <Reveal delay={0.12} className="mt-6 md:mt-8">
          <p className="text-ink-soft text-lg leading-relaxed max-w-measure">
            Se ficar alguma dúvida que não está por aqui, fale com a gente pelo e-mail{' '}
            <a
              href="mailto:casamento@brimax.life"
              className="underline underline-offset-4 decoration-ink/30 hover:decoration-ink"
            >
              casamento@brimax.life
            </a>
            .
          </p>
        </Reveal>

        <Reveal delay={0.18} className="mt-10 md:mt-14">
          <ul className="flex flex-col divide-y divide-ink/10 border-y border-ink/10">
            {faqEntries.map((entry) => (
              <li key={entry.question}>
                <details className="group">
                  <summary className="flex items-start gap-5 py-6 md:py-7 cursor-pointer list-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember focus-visible:ring-offset-2 focus-visible:ring-offset-paper-warm rounded-sm">
                    <div className="flex-1 min-w-0">
                      <p className="text-eyebrow uppercase text-ink-muted mb-2">{entry.topic}</p>
                      <p className="font-display text-xl md:text-2xl leading-tight tracking-tight">
                        {entry.question}
                      </p>
                    </div>
                    <span
                      aria-hidden="true"
                      className="shrink-0 mt-1 w-10 h-10 rounded-full border border-ink/20 inline-flex items-center justify-center transition-transform duration-[var(--dur-fast)] ease-editorial group-open:rotate-45"
                    >
                      <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                        <path
                          d="M7 1v12M1 7h12"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                        />
                      </svg>
                    </span>
                  </summary>
                  <div className="pb-7 md:pb-8 pr-14 md:pr-16 -mt-1">
                    <p className="text-ink-soft leading-relaxed max-w-measure">{entry.answer}</p>
                  </div>
                </details>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
