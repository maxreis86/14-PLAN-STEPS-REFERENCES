import { useEffect, useId, useMemo, useState } from 'react';
import type { Gift } from '../../data/site';
import { giftFundedPercent } from '../../data/site';
import { formatBRL } from '../../lib/currency';
import { FundingProgressBar } from '../primitives/FundingProgressBar';
import { GiftIllustration } from '../primitives/GiftIllustration';
import { Modal } from '../primitives/Modal';

interface FractionalContributeDialogProps {
  gift: Gift | null;
  onClose: () => void;
  onConfirm: (gift: Gift, parts: number) => void;
}

export function FractionalContributeDialog({
  gift,
  onClose,
  onConfirm,
}: FractionalContributeDialogProps) {
  const titleId = useId();
  const [parts, setParts] = useState(1);

  const remainingParts = useMemo(() => {
    if (!gift || gift.totalParts == null || gift.partsFunded == null) return 0;
    return Math.max(0, gift.totalParts - gift.partsFunded);
  }, [gift]);

  useEffect(() => {
    setParts(gift ? 1 : 1);
  }, [gift?.id]);

  if (!gift) {
    return (
      <Modal open={false} onClose={onClose}>
        <span />
      </Modal>
    );
  }

  const { partValue = 0, totalParts = 0, partsFunded = 0 } = {
    partValue: gift.partValue ?? 0,
    totalParts: gift.totalParts ?? 0,
    partsFunded: gift.partsFunded ?? 0,
  };

  const clampedParts = Math.max(1, Math.min(remainingParts, Math.floor(parts || 1)));
  const contribution = clampedParts * partValue;
  const percent = giftFundedPercent(gift);
  const fundedAmount = partValue * partsFunded;

  const bump = (delta: number) => {
    setParts((p) => Math.max(1, Math.min(remainingParts, Math.floor((p || 1) + delta))));
  };

  const handleConfirm = () => {
    onConfirm(gift, clampedParts);
  };

  return (
    <Modal open={gift !== null} onClose={onClose} labelledBy={titleId}>
      <div className="flex items-start gap-5 p-5 md:p-7 border-b border-ink/10">
        <div className="w-24 h-24 md:w-28 md:h-28 shrink-0 rounded-card overflow-hidden">
          <GiftIllustration kind={gift.illustration} aspect="1 / 1" />
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-eyebrow uppercase text-ink-muted mb-1">Contribuir</p>
          <h3
            id={titleId}
            className="font-display text-2xl md:text-[1.75rem] leading-tight tracking-tight text-ink"
          >
            {gift.name}
          </h3>
          <p className="mt-1.5 text-sm text-ink-soft">{gift.description}</p>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Fechar"
          className="w-10 h-10 shrink-0 rounded-full border border-ink/15 hover:border-ink/40 transition-colors duration-[var(--dur-fast)] ease-editorial flex items-center justify-center"
        >
          <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
            <path
              d="M2 2l10 10M12 2L2 12"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </svg>
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-5 md:p-7 flex flex-col gap-6">
        <dl className="grid grid-cols-2 gap-x-6 gap-y-3">
          <div>
            <dt className="text-eyebrow uppercase text-ink-muted mb-1">Cada cota</dt>
            <dd className="font-display text-xl tabular-nums">
              Cada cota: {formatBRL(partValue)}
            </dd>
          </div>
          <div>
            <dt className="text-eyebrow uppercase text-ink-muted mb-1">Disponível</dt>
            <dd className="font-display text-xl tabular-nums">
              {remainingParts} cotas disponíveis
            </dd>
          </div>
        </dl>

        <FundingProgressBar
          percent={percent}
          fundedAmount={fundedAmount}
          totalAmount={gift.totalValue}
          remainingParts={remainingParts}
          totalParts={totalParts}
        />

        <div>
          <label
            htmlFor={`${titleId}-qty`}
            className="text-eyebrow uppercase text-ink-muted block mb-3"
          >
            Quantidade de cotas
          </label>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => bump(-1)}
              disabled={clampedParts <= 1}
              className="w-12 h-12 rounded-full border border-ink/20 text-ink font-medium text-lg disabled:opacity-40 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember focus-visible:ring-offset-2 focus-visible:ring-offset-paper"
              aria-label="Remover uma cota"
            >
              −
            </button>
            <input
              id={`${titleId}-qty`}
              type="number"
              min={1}
              max={remainingParts}
              step={1}
              inputMode="numeric"
              value={clampedParts}
              onChange={(e) => {
                const raw = Number.parseInt(e.target.value, 10);
                if (Number.isNaN(raw)) return;
                setParts(Math.max(1, Math.min(remainingParts, Math.floor(raw))));
              }}
              className="w-20 h-12 text-center font-display text-2xl tabular-nums bg-paper border border-ink/15 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember"
              data-autofocus
              aria-describedby={`${titleId}-helper`}
            />
            <button
              type="button"
              onClick={() => bump(1)}
              disabled={clampedParts >= remainingParts}
              className="w-12 h-12 rounded-full border border-ink/20 text-ink font-medium text-lg disabled:opacity-40 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember focus-visible:ring-offset-2 focus-visible:ring-offset-paper"
              aria-label="Adicionar uma cota"
            >
              +
            </button>
          </div>
          <p id={`${titleId}-helper`} className="mt-3 text-sm text-ink-muted">
            Sua contribuição: <span className="text-ink font-medium tabular-nums">{formatBRL(contribution)}</span>
          </p>
        </div>
      </div>

      <div className="p-5 md:p-7 border-t border-ink/10 flex flex-col-reverse md:flex-row md:items-center gap-3 md:justify-between">
        <button
          type="button"
          onClick={onClose}
          className="inline-flex items-center justify-center rounded-full border border-ink/20 text-ink px-5 py-3 text-sm font-medium hover:border-ink/50 transition-colors duration-[var(--dur-fast)] ease-editorial"
        >
          Cancelar
        </button>
        <button
          type="button"
          onClick={handleConfirm}
          className="inline-flex items-center justify-center rounded-full bg-ink text-paper px-5 py-3 text-sm font-medium transition-transform duration-[var(--dur-fast)] ease-editorial hover:-translate-y-[1px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember focus-visible:ring-offset-2 focus-visible:ring-offset-paper"
        >
          Confirmar contribuição · {formatBRL(contribution)}
        </button>
      </div>
    </Modal>
  );
}
