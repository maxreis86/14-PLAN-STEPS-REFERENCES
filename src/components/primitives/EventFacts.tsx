import { event } from '../../data/site';

interface EventFactsProps {
  layout?: 'stack' | 'inline';
  tone?: 'ink' | 'paper';
  className?: string;
}

export function EventFacts({ layout = 'stack', tone = 'ink', className }: EventFactsProps) {
  const color = tone === 'ink' ? 'text-ink' : 'text-paper';
  const muted = tone === 'ink' ? 'text-ink-muted' : 'text-paper/70';

  if (layout === 'inline') {
    return (
      <dl
        className={[
          'flex flex-wrap items-center gap-x-6 gap-y-2 text-sm',
          color,
          className ?? '',
        ].join(' ')}
      >
        <div className="flex items-center gap-2">
          <dt className={`text-eyebrow uppercase ${muted}`}>Data</dt>
          <dd className="font-medium">{event.dateLabel}</dd>
        </div>
        <div className="flex items-center gap-2">
          <dt className={`text-eyebrow uppercase ${muted}`}>Hora</dt>
          <dd className="font-medium">{event.timeLabel}</dd>
        </div>
        <div className="flex items-center gap-2 min-w-0">
          <dt className={`text-eyebrow uppercase ${muted}`}>Local</dt>
          <dd className="font-medium truncate">{event.venue}</dd>
        </div>
      </dl>
    );
  }

  return (
    <dl className={['grid gap-5 sm:grid-cols-3', color, className ?? ''].join(' ')}>
      <div>
        <dt className={`text-eyebrow uppercase ${muted} mb-1`}>Data</dt>
        <dd className="font-display text-2xl">{event.dateLabel}</dd>
      </div>
      <div>
        <dt className={`text-eyebrow uppercase ${muted} mb-1`}>Hora</dt>
        <dd className="font-display text-2xl">{event.timeLabel}</dd>
      </div>
      <div>
        <dt className={`text-eyebrow uppercase ${muted} mb-1`}>Local</dt>
        <dd className="font-medium leading-snug">
          {event.venue}
          <br />
          <span className={`text-sm ${muted}`}>{event.address}</span>
        </dd>
      </div>
    </dl>
  );
}
