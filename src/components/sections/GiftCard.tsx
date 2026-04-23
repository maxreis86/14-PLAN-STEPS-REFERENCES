import type { Gift } from '../../data/site';
import { giftFundedPercent, isGiftFullyFunded } from '../../data/site';
import { formatBRL, formatBRLShort } from '../../lib/currency';
import { FundingProgressBar } from '../primitives/FundingProgressBar';
import { GiftIllustration } from '../primitives/GiftIllustration';

interface GiftCardProps {
  gift: Gift;
  onOpenContribute: (gift: Gift) => void;
  onSelectFullGift: (gift: Gift) => void;
}

export function GiftCard({ gift, onOpenContribute, onSelectFullGift }: GiftCardProps) {
  const fullyFunded = isGiftFullyFunded(gift);
  const percent = giftFundedPercent(gift);
  const titleId = `gift-${gift.id}-title`;

  const remainingParts =
    gift.fractional && gift.totalParts != null && gift.partsFunded != null
      ? gift.totalParts - gift.partsFunded
      : 0;
  const fundedAmount =
    gift.fractional && gift.partValue != null && gift.partsFunded != null
      ? gift.partValue * gift.partsFunded
      : fullyFunded
        ? gift.totalValue
        : 0;

  return (
    <article
      aria-labelledby={titleId}
      aria-disabled={fullyFunded}
      className={[
        'flex flex-col h-full bg-paper border border-ink/10 rounded-card overflow-hidden shadow-card',
        fullyFunded ? 'opacity-75' : '',
      ].join(' ')}
    >
      <div className="relative">
        <GiftIllustration kind={gift.illustration} aspect="4 / 3" muted={fullyFunded} />
        {fullyFunded ? (
          <span className="absolute top-3 right-3 inline-flex items-center rounded-full bg-ink text-paper text-xs font-medium tracking-wide px-3 py-1">
            Presente já garantido
          </span>
        ) : null}
      </div>

      <div className="flex-1 p-6 flex flex-col gap-4">
        <div>
          <p className="text-eyebrow uppercase text-ink-muted mb-2">
            {gift.fractional ? 'Cotas · presente coletivo' : 'Presente individual'}
          </p>
          <h3
            id={titleId}
            className="font-display text-xl md:text-[1.5rem] leading-tight tracking-tight text-ink"
          >
            {gift.name}
          </h3>
          <p className="mt-2 text-sm text-ink-soft">{gift.description}</p>
        </div>

        <dl className="flex flex-wrap items-baseline gap-x-6 gap-y-2">
          <div>
            <dt className="text-eyebrow uppercase text-ink-muted mb-0.5">Valor total</dt>
            <dd className="font-display text-lg text-ink tabular-nums">
              {formatBRL(gift.totalValue)}
            </dd>
          </div>
          {gift.fractional && gift.partValue != null ? (
            <div>
              <dt className="text-eyebrow uppercase text-ink-muted mb-0.5">Cada cota</dt>
              <dd className="font-display text-lg text-ink tabular-nums">
                {formatBRLShort(gift.partValue)}
              </dd>
            </div>
          ) : null}
        </dl>

        {gift.fractional && gift.totalParts != null ? (
          <FundingProgressBar
            percent={percent}
            fundedAmount={fundedAmount}
            totalAmount={gift.totalValue}
            remainingParts={remainingParts}
            totalParts={gift.totalParts}
            labelId={titleId}
            dim={fullyFunded}
          />
        ) : null}

        <div className="mt-auto pt-2">
          {fullyFunded ? (
            <button
              type="button"
              disabled
              className="w-full inline-flex items-center justify-center rounded-full bg-ink/10 text-ink-muted px-5 py-3 text-sm font-medium cursor-not-allowed"
              aria-label={`${gift.name} — presente já garantido, não disponível para contribuição.`}
            >
              Presente já garantido
            </button>
          ) : gift.fractional ? (
            <button
              type="button"
              onClick={() => onOpenContribute(gift)}
              className="w-full inline-flex items-center justify-center rounded-full bg-ink text-paper px-5 py-3 text-sm font-medium transition-transform duration-[var(--dur-fast)] ease-editorial hover:-translate-y-[1px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember focus-visible:ring-offset-2 focus-visible:ring-offset-paper"
              aria-label={`Contribuir com cotas de ${gift.name}. Cada cota ${formatBRL(gift.partValue ?? 0)}.`}
            >
              Contribuir
            </button>
          ) : (
            <button
              type="button"
              onClick={() => onSelectFullGift(gift)}
              className="w-full inline-flex items-center justify-center rounded-full bg-ink text-paper px-5 py-3 text-sm font-medium transition-transform duration-[var(--dur-fast)] ease-editorial hover:-translate-y-[1px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember focus-visible:ring-offset-2 focus-visible:ring-offset-paper"
            >
              Escolher presente
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
