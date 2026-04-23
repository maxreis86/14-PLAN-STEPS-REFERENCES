import type { GiftIllustration as GiftKind } from '../../data/site';

interface GiftIllustrationProps {
  kind: GiftKind;
  aspect?: string;
  className?: string;
  muted?: boolean;
}

const PALETTES: Record<GiftKind, [string, string, string]> = {
  mixer: ['#f4e7d7', '#e9d5b8', '#a7432a'],
  pan: ['#efe0c9', '#ddc5a1', '#3a322b'],
  dinnerware: ['#f4ece0', '#e4d7bf', '#6a5e54'],
  vacuum: ['#ede6d7', '#d4cab2', '#3a322b'],
  bed: ['#f3ebd7', '#dfd1b2', '#6a5e54'],
  towel: ['#f5ecd9', '#e3d2ad', '#a4ad9a'],
  frame: ['#f4e9d1', '#e2cfa4', '#3a322b'],
  candle: ['#f7ead2', '#e9d3a1', '#a7432a'],
  tea: ['#eddfc5', '#d9c59a', '#3a322b'],
};

const LABELS: Record<GiftKind, string> = {
  mixer: 'Robô de cozinha',
  pan: 'Jogo de panelas',
  dinnerware: 'Aparelho de jantar',
  vacuum: 'Aspirador robô',
  bed: 'Jogo de cama',
  towel: 'Toalhas',
  frame: 'Porta-retrato',
  candle: 'Vela decorativa',
  tea: 'Kit chá da tarde',
};

function Glyph({ kind, stroke }: { kind: GiftKind; stroke: string }) {
  const common = {
    fill: 'none',
    stroke,
    strokeWidth: 1.6,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
  };
  switch (kind) {
    case 'mixer':
      return (
        <g {...common}>
          <path d="M24 58h40v6H24z" />
          <path d="M28 58V40a14 14 0 0 1 14-14h4a14 14 0 0 1 14 14v18" />
          <circle cx="44" cy="38" r="6" />
          <path d="M44 26v-6M40 20h8" />
        </g>
      );
    case 'pan':
      return (
        <g {...common}>
          <path d="M20 36h44l-4 24a4 4 0 0 1-4 4H28a4 4 0 0 1-4-4z" />
          <path d="M64 38h8a3 3 0 0 1 3 3v2a3 3 0 0 1-3 3h-7" />
          <path d="M22 30h40" />
        </g>
      );
    case 'dinnerware':
      return (
        <g {...common}>
          <circle cx="34" cy="44" r="16" />
          <circle cx="34" cy="44" r="10" />
          <path d="M54 28l10 4-4 10" />
          <path d="M56 36l8 8" />
        </g>
      );
    case 'vacuum':
      return (
        <g {...common}>
          <circle cx="44" cy="44" r="20" />
          <circle cx="44" cy="44" r="5" />
          <path d="M26 50l-4 6M62 50l4 6" />
        </g>
      );
    case 'bed':
      return (
        <g {...common}>
          <path d="M16 48h56v14H16z" />
          <path d="M20 48V36a4 4 0 0 1 4-4h40a4 4 0 0 1 4 4v12" />
          <path d="M28 40h12M48 40h12" />
        </g>
      );
    case 'towel':
      return (
        <g {...common}>
          <path d="M22 22h44v44H22z" />
          <path d="M22 36h44M22 50h44" />
          <path d="M30 26v-2M50 26v-2" />
        </g>
      );
    case 'frame':
      return (
        <g {...common}>
          <path d="M22 22h44v44H22z" />
          <path d="M30 54l8-10 6 6 10-14 8 12" />
          <circle cx="34" cy="34" r="3" />
        </g>
      );
    case 'candle':
      return (
        <g {...common}>
          <path d="M38 30h12v28H38z" />
          <path d="M34 58h20" />
          <path d="M44 24c0 3 3 5 3 8a3 3 0 0 1-6 0c0-3 3-5 3-8z" />
        </g>
      );
    case 'tea':
      return (
        <g {...common}>
          <path d="M24 36h36l-3 24a4 4 0 0 1-4 4H31a4 4 0 0 1-4-4z" />
          <path d="M60 38h6a4 4 0 0 1 0 8h-5" />
          <path d="M34 28c0-3 3-4 3-7M44 28c0-3 3-4 3-7" />
        </g>
      );
  }
}

export function GiftIllustration({
  kind,
  aspect = '4 / 3',
  className,
  muted = false,
}: GiftIllustrationProps) {
  const [bg1, bg2, accent] = PALETTES[kind];
  return (
    <div
      className={['relative overflow-hidden', className ?? ''].join(' ').trim()}
      style={{ aspectRatio: aspect }}
      role="img"
      aria-label={`Ilustração representando ${LABELS[kind]}.`}
    >
      <div
        className="absolute inset-0"
        style={{ background: `linear-gradient(135deg, ${bg1} 0%, ${bg2} 100%)` }}
      />
      <svg
        viewBox="0 0 88 88"
        className={[
          'absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[58%] max-w-[180px]',
          muted ? 'opacity-40' : 'opacity-90',
        ].join(' ')}
        aria-hidden="true"
      >
        <Glyph kind={kind} stroke={accent} />
      </svg>
      <p
        className="absolute left-4 bottom-3 text-eyebrow uppercase text-ink-muted"
        aria-hidden="true"
      >
        {LABELS[kind]} · imagem a substituir
      </p>
    </div>
  );
}
