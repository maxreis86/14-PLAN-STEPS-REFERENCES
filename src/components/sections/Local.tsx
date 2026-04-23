import { useState } from 'react';
import { event } from '../../data/site';
import { Button } from '../primitives/Button';
import { useLiveRegion } from '../primitives/LiveRegion';
import { Reveal } from '../primitives/Reveal';

const mapsQuery = encodeURIComponent(`${event.venue}, ${event.address}`);
const mapsDirectionsUrl = `https://www.google.com/maps/search/?api=1&query=${mapsQuery}`;
const mapEmbedUrl = `https://www.google.com/maps?q=${mapsQuery}&hl=pt-BR&output=embed`;

export function Local() {
  const { announce } = useLiveRegion();
  const [copied, setCopied] = useState(false);

  const copyAddress = async () => {
    const text = `${event.venue}, ${event.address}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      announce('Endereço copiado.');
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      announce('Não foi possível copiar. Selecione o endereço manualmente.');
    }
  };

  return (
    <section
      id="local"
      aria-labelledby="local-heading"
      className="bg-paper text-ink py-[var(--space-section)]"
    >
      <div className="max-w-editorial mx-auto px-5 md:px-10">
        <Reveal>
          <p className="text-eyebrow uppercase text-ink-muted mb-4">Local da Cerimônia</p>
        </Reveal>

        <div className="grid gap-10 lg:gap-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] items-start">
          <div>
            <Reveal delay={0.05}>
              <h2
                id="local-heading"
                className="font-display text-display-lg tracking-tight"
              >
                Buffet Tulipas · Villa Valentim.
              </h2>
            </Reveal>

            <Reveal delay={0.12} className="mt-6 md:mt-8">
              <p className="text-ink-soft text-lg leading-relaxed max-w-measure">
                Cerimônia às 15h, seguida de recepção para celebrarmos juntos.
              </p>
            </Reveal>

            <Reveal delay={0.18} className="mt-10">
              <dl className="grid gap-6 sm:grid-cols-2">
                <div>
                  <dt className="text-eyebrow uppercase text-ink-muted mb-1">Data</dt>
                  <dd className="font-display text-2xl">{event.dateLabel}</dd>
                </div>
                <div>
                  <dt className="text-eyebrow uppercase text-ink-muted mb-1">Horário</dt>
                  <dd className="font-display text-2xl">Cerimônia às 15h</dd>
                </div>
                <div className="sm:col-span-2">
                  <dt className="text-eyebrow uppercase text-ink-muted mb-1">Endereço</dt>
                  <dd>
                    <p className="font-medium leading-snug">{event.venue}</p>
                    <p className="text-ink-soft leading-snug select-all">{event.address}</p>
                  </dd>
                </div>
              </dl>
            </Reveal>

            <Reveal delay={0.26} className="mt-8 flex flex-wrap gap-4">
              <Button
                as="a"
                href={mapsDirectionsUrl}
                target="_blank"
                rel="noreferrer noopener"
                variant="primary"
                size="lg"
              >
                Ver no mapa
              </Button>
              <Button
                as="button"
                onClick={copyAddress}
                variant="secondary"
                size="lg"
                aria-live="polite"
              >
                {copied ? 'Endereço copiado' : 'Copiar endereço'}
              </Button>
            </Reveal>
          </div>

          <Reveal delay={0.2}>
            <div className="relative overflow-hidden rounded-card shadow-card border border-ink/10 bg-paper-warm aspect-[4/3] lg:aspect-auto lg:h-[32rem]">
              <iframe
                src={mapEmbedUrl}
                title={`Mapa de ${event.venue} — ${event.address}`}
                className="absolute inset-0 h-full w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
