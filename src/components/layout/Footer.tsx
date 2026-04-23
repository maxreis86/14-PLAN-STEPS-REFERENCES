import { couple, event, socials } from '../../data/site';

function InstagramIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="17.5" cy="6.5" r="1.1" fill="currentColor" />
    </svg>
  );
}

function YoutubeIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="2.5" y="5" width="19" height="14" rx="3.5" stroke="currentColor" strokeWidth="1.6" />
      <path d="M10.5 9.2v5.6l4.6-2.8-4.6-2.8z" fill="currentColor" />
    </svg>
  );
}

export function Footer() {
  return (
    <footer className="bg-ink text-paper">
      <div className="max-w-editorial mx-auto px-5 md:px-10 py-14 md:py-20">
        <div className="grid gap-10 md:grid-cols-[1.2fr_1fr] md:items-end">
          <div>
            <p className="text-eyebrow uppercase text-paper/60 mb-3">
              {couple.brand} · {couple.bride} + {couple.groom}
            </p>
            <p className="font-display text-display-lg tracking-tight text-paper">
              {couple.visibleName}
            </p>
            <p className="mt-5 text-paper/75 max-w-measure leading-relaxed">
              {event.dateLabel} · {event.timeLabel} · {event.venue}.
            </p>
            <p className="mt-6 font-display text-2xl italic text-paper/85">
              Com carinho, Brida e Max.
            </p>
          </div>

          <div className="flex flex-col gap-5 md:items-end">
            <a
              href={`mailto:${socials.email}`}
              className="inline-flex items-center gap-2 text-paper underline underline-offset-4 decoration-paper/30 hover:decoration-paper"
            >
              {socials.email}
            </a>

            <nav aria-label="Redes sociais" className="flex items-center gap-3">
              <a
                href={socials.instagram}
                target="_blank"
                rel="noreferrer noopener"
                aria-label="Abrir Instagram @brimax.life em nova aba"
                className="inline-flex items-center justify-center w-11 h-11 rounded-full border border-paper/25 hover:border-paper transition-colors duration-[var(--dur-fast)] ease-editorial"
              >
                <InstagramIcon />
              </a>
              <a
                href={socials.youtube}
                target="_blank"
                rel="noreferrer noopener"
                aria-label="Abrir canal do YouTube @brimaxLife em nova aba"
                className="inline-flex items-center justify-center w-11 h-11 rounded-full border border-paper/25 hover:border-paper transition-colors duration-[var(--dur-fast)] ease-editorial"
              >
                <YoutubeIcon />
              </a>
            </nav>
          </div>
        </div>

        <div className="mt-12 md:mt-16 pt-6 border-t border-paper/10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-sm text-paper/60">
          <p>© {new Date().getFullYear()} Brimax.life</p>
          <p>São Paulo · {event.dateLabel}</p>
        </div>
      </div>
    </footer>
  );
}
