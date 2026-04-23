import { useMemo, useState } from 'react';
import { gifts, sortGifts, type Gift } from '../../data/site';
import { Carousel } from '../primitives/Carousel';
import { useLiveRegion } from '../primitives/LiveRegion';
import { Reveal } from '../primitives/Reveal';
import { FractionalContributeDialog } from './FractionalContributeDialog';
import { GiftCard } from './GiftCard';

const SUCCESS_COPY =
  'Obrigado pelo seu interesse! O link para a lista completa estará disponível em breve.';

export function ListaPresentes() {
  const ordered = useMemo(() => sortGifts(gifts), []);
  const [contributeGift, setContributeGift] = useState<Gift | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);
  const { announce } = useLiveRegion();

  const openContribute = (gift: Gift) => {
    setFeedback(null);
    setContributeGift(gift);
  };

  const handleFullGift = () => {
    setFeedback(SUCCESS_COPY);
    announce(SUCCESS_COPY);
  };

  const handleConfirm = () => {
    setContributeGift(null);
    setFeedback(SUCCESS_COPY);
    announce(SUCCESS_COPY);
  };

  return (
    <section
      id="presentes"
      aria-labelledby="presentes-heading"
      className="bg-cream text-ink py-[var(--space-section)]"
    >
      <div className="max-w-editorial mx-auto px-5 md:px-10">
        <Reveal>
          <p className="text-eyebrow uppercase text-ink-muted mb-4">Lista de Presentes</p>
        </Reveal>
        <Reveal delay={0.05}>
          <h2
            id="presentes-heading"
            className="font-display text-display-lg tracking-tight max-w-editorial"
          >
            Se quiser nos presentear, preparamos uma seleção.
          </h2>
        </Reveal>
        <Reveal delay={0.12} className="mt-6 md:mt-8">
          <p className="text-ink-soft text-lg leading-relaxed max-w-measure">
            Se quiser nos presentear, preparamos uma seleção para nossa nova fase. Alguns presentes
            podem ser comprados em cotas — guardamos todas as contribuições com muito carinho.
          </p>
        </Reveal>
        <Reveal delay={0.18} className="mt-6">
          <p className="text-xs md:text-sm text-ink-muted max-w-measure italic">
            Esta é uma prévia visual da lista. A finalização e o pagamento ficarão disponíveis em
            breve, quando o link da lista completa for publicado.
          </p>
        </Reveal>
      </div>

      <div className="mt-12 md:mt-16">
        <Carousel
          items={ordered}
          ariaLabel="Lista de presentes"
          progressMode="numbers"
          peek="md"
          getKey={(g) => g.id}
          getLabel={(g) => g.name}
          renderCard={(gift) => (
            <GiftCard
              gift={gift}
              onOpenContribute={openContribute}
              onSelectFullGift={handleFullGift}
            />
          )}
        />
      </div>

      {feedback ? (
        <div className="max-w-editorial mx-auto px-5 md:px-10 mt-10">
          <Reveal>
            <div
              role="status"
              className="bg-paper border border-ink/10 rounded-card p-5 md:p-6 flex flex-col md:flex-row md:items-center md:justify-between gap-3 shadow-card"
            >
              <p className="text-ink">{feedback}</p>
              <button
                type="button"
                onClick={() => setFeedback(null)}
                className="self-start md:self-auto text-sm underline underline-offset-4 decoration-ink/30 hover:decoration-ink"
              >
                Fechar aviso
              </button>
            </div>
          </Reveal>
        </div>
      ) : null}

      <FractionalContributeDialog
        gift={contributeGift}
        onClose={() => setContributeGift(null)}
        onConfirm={handleConfirm}
      />
    </section>
  );
}
