import { vendors } from '../../data/site';
import type { Vendor } from '../../types/site';
import { Carousel } from '../primitives/Carousel';
import { Reveal } from '../primitives/Reveal';

function monogram(name: string): string {
  const words = name
    .replace(/[^\p{L} ]+/gu, ' ')
    .split(/\s+/)
    .filter(Boolean);
  if (words.length === 0) return '•';
  if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
  return (words[0][0] + words[words.length - 1][0]).toUpperCase();
}

function instagramHandle(url: string): string {
  const match = url.match(/instagram\.com\/([^/?#]+)/i);
  return match ? `@${match[1]}` : url;
}

function VendorCard({ vendor, index, total }: { vendor: Vendor; index: number; total: number }) {
  return (
    <article className="flex flex-col h-full bg-paper rounded-card p-6 md:p-7 border border-ink/10">
      <header className="flex items-start justify-between gap-4">
        <span
          aria-hidden="true"
          className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-cream border border-ink/10 font-display text-lg tracking-wider text-ink"
        >
          {monogram(vendor.name)}
        </span>
        <span className="text-eyebrow uppercase text-ink-muted tabular-nums">
          {String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
        </span>
      </header>

      <p className="mt-6 inline-flex self-start text-eyebrow uppercase text-ember bg-ember/10 rounded-full px-3 py-1 tracking-[0.22em]">
        {vendor.role}
      </p>

      <h3 className="mt-4 font-display text-2xl md:text-[1.75rem] leading-tight tracking-tight text-ink">
        {vendor.name}
      </h3>

      <div className="mt-auto pt-8">
        <a
          href={vendor.instagram}
          target="_blank"
          rel="noreferrer noopener"
          className="inline-flex items-center gap-2 text-sm text-ink underline underline-offset-4 decoration-ink/30 hover:decoration-ink transition-colors duration-[var(--dur-fast)] ease-editorial"
          aria-label={`Ver ${vendor.name} no Instagram — abre em nova aba`}
        >
          <span>{instagramHandle(vendor.instagram)}</span>
          <span aria-hidden="true" className="text-ink-muted">Ver no Instagram ↗</span>
        </a>
      </div>
    </article>
  );
}

export function Fornecedores() {
  return (
    <section
      id="fornecedores"
      aria-labelledby="fornecedores-heading"
      className="bg-paper text-ink py-[var(--space-section)]"
    >
      <div className="max-w-editorial mx-auto px-5 md:px-10">
        <Reveal>
          <p className="text-eyebrow uppercase text-ink-muted mb-4">Fornecedores</p>
        </Reveal>
        <Reveal delay={0.05}>
          <h2
            id="fornecedores-heading"
            className="font-display text-display-lg tracking-tight max-w-editorial"
          >
            As mãos que preparam o nosso dia.
          </h2>
        </Reveal>
        <Reveal delay={0.12} className="mt-6 md:mt-8">
          <p className="text-ink-soft text-lg leading-relaxed max-w-measure">
            Profissionais que ajudam a transformar esse dia em uma experiência ainda mais especial.
          </p>
        </Reveal>
      </div>

      <div className="mt-12 md:mt-16">
        <Carousel
          items={vendors}
          ariaLabel="Fornecedores do casamento de Brida e Max"
          progressMode="numbers"
          peek="md"
          getKey={(v) => v.instagram}
          getLabel={(v) => v.name}
          renderCard={(vendor, i) => (
            <VendorCard vendor={vendor} index={i} total={vendors.length} />
          )}
        />
      </div>
    </section>
  );
}
