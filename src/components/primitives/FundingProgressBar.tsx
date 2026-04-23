import { formatBRLShort } from '../../lib/currency';

interface FundingProgressBarProps {
  percent: number;
  fundedAmount: number;
  totalAmount: number;
  remainingParts: number;
  totalParts: number;
  labelId?: string;
  dim?: boolean;
}

export function FundingProgressBar({
  percent,
  fundedAmount,
  totalAmount,
  remainingParts,
  totalParts,
  labelId,
  dim = false,
}: FundingProgressBarProps) {
  const clamped = Math.max(0, Math.min(100, percent));
  const partsFunded = totalParts - remainingParts;
  return (
    <div className={dim ? 'opacity-60' : ''}>
      <div className="flex items-baseline justify-between gap-3">
        <span className="text-sm font-medium text-ink tabular-nums">
          {Math.round(clamped)}%
        </span>
        <span className="text-xs text-ink-muted tabular-nums">
          {formatBRLShort(fundedAmount)} de {formatBRLShort(totalAmount)}
        </span>
      </div>
      <div
        className="mt-2 h-2 rounded-full bg-ink/10 overflow-hidden"
        role="progressbar"
        aria-valuenow={Math.round(clamped)}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-labelledby={labelId}
      >
        <div
          className="h-full rounded-full bg-ember transition-[width] duration-[var(--dur-base)] ease-editorial"
          style={{ width: `${clamped}%` }}
        />
      </div>
      <p className="mt-2 text-xs text-ink-muted tabular-nums">
        {remainingParts > 0
          ? `${remainingParts} cota${remainingParts === 1 ? '' : 's'} restante${remainingParts === 1 ? '' : 's'}`
          : `${partsFunded} cotas garantidas`}
      </p>
    </div>
  );
}
