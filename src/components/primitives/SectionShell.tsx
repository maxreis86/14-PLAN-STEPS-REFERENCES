import type { ReactNode } from 'react';
import { Reveal } from './Reveal';

interface SectionShellProps {
  id: string;
  eyebrow?: string;
  heading: string;
  headingId?: string;
  children?: ReactNode;
  bleed?: boolean;
  tone?: 'paper' | 'paper-warm' | 'cream' | 'ink';
  minHeight?: boolean;
}

export function SectionShell({
  id,
  eyebrow,
  heading,
  headingId,
  children,
  bleed = false,
  tone = 'paper',
  minHeight = true,
}: SectionShellProps) {
  const labelledBy = headingId ?? `${id}-heading`;
  const toneClass: Record<typeof tone, string> = {
    paper: 'bg-paper text-ink',
    'paper-warm': 'bg-paper-warm text-ink',
    cream: 'bg-cream text-ink',
    ink: 'bg-ink text-paper',
  };

  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={[
        'relative',
        'py-[var(--space-section)]',
        toneClass[tone],
        minHeight ? 'min-h-[60vh]' : '',
      ].join(' ')}
    >
      <div className={bleed ? 'w-full' : 'max-w-editorial mx-auto px-5 md:px-10'}>
        <Reveal>
          {eyebrow ? (
            <p className="text-eyebrow uppercase text-ink-muted mb-4">{eyebrow}</p>
          ) : null}
          <h2
            id={labelledBy}
            className="font-display text-display-lg tracking-tight max-w-editorial"
          >
            {heading}
          </h2>
        </Reveal>
        {children ? <div className="mt-10 md:mt-14">{children}</div> : null}
      </div>
    </section>
  );
}
