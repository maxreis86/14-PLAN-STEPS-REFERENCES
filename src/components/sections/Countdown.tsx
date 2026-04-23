import { event } from '../../data/site';
import { useCountdown } from '../../hooks/useCountdown';
import { Reveal } from '../primitives/Reveal';

function pad(n: number): string {
  return n.toString().padStart(2, '0');
}

interface UnitProps {
  value: number;
  label: string;
}

function Unit({ value, label }: UnitProps) {
  return (
    <div className="flex flex-col items-start">
      <span
        className="font-display leading-none tracking-tight text-ink tabular-nums"
        style={{ fontSize: 'clamp(3.25rem, 11vw, 7rem)' }}
        aria-hidden="true"
      >
        {pad(value)}
      </span>
      <span className="mt-2 text-eyebrow uppercase text-ink-muted">{label}</span>
    </div>
  );
}

export function Countdown() {
  const { days, hours, minutes, seconds, expired } = useCountdown(event.dateIso);

  return (
    <section
      id="contagem"
      aria-labelledby="contagem-heading"
      className="bg-paper-warm text-ink py-[var(--space-section)]"
    >
      <div className="max-w-editorial mx-auto px-5 md:px-10">
        <Reveal>
          <p className="text-eyebrow uppercase text-ink-muted mb-4">Contagem Regressiva</p>
        </Reveal>

        {expired ? (
          <Reveal delay={0.08}>
            <h2
              id="contagem-heading"
              className="font-display text-display-lg tracking-tight max-w-editorial"
            >
              Hoje celebramos esse momento especial.
            </h2>
            <p className="mt-5 text-ink-soft max-w-measure text-lg">
              {event.dateLabel} · {event.timeLabel} · {event.venue}.
            </p>
          </Reveal>
        ) : (
          <>
            <Reveal delay={0.08}>
              <h2
                id="contagem-heading"
                className="font-display text-display-md tracking-tight text-ink-soft"
              >
                Faltam
              </h2>
            </Reveal>

            <Reveal delay={0.18}>
              <div
                role="timer"
                aria-live="off"
                aria-label={`Faltam ${days} dias, ${hours} horas, ${minutes} minutos e ${seconds} segundos para o casamento.`}
                className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-x-6 gap-y-8 max-w-[52rem]"
              >
                <Unit value={days} label="dias" />
                <Unit value={hours} label="horas" />
                <Unit value={minutes} label="minutos" />
                <Unit value={seconds} label="segundos" />
              </div>
            </Reveal>

            <Reveal delay={0.28}>
              <p className="mt-10 font-display text-display-md tracking-tight text-ink">
                para celebrarmos juntos.
              </p>
              <p className="mt-4 text-ink-muted text-sm">
                {event.dateLabel} · {event.timeLabel} · horário de Brasília.
              </p>
            </Reveal>
          </>
        )}
      </div>
    </section>
  );
}
