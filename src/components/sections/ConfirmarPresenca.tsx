import { useId, useMemo, useRef, useState, type FormEvent } from 'react';
import {
  buildPayload,
  rsvpContactEmail,
  searchInvitation,
  type InvitationGroup,
  type RsvpPayload,
  type SearchResult,
} from '../../data/guests';
import { useLiveRegion } from '../primitives/LiveRegion';
import { Reveal } from '../primitives/Reveal';

const INITIAL: SearchResult = { kind: 'empty' };

export function ConfirmarPresenca() {
  const { announce } = useLiveRegion();
  const [query, setQuery] = useState('');
  const [result, setResult] = useState<SearchResult>(INITIAL);
  const [attending, setAttending] = useState<Record<string, boolean>>({});
  const [submitted, setSubmitted] = useState<RsvpPayload | null>(null);
  const [searching, setSearching] = useState(false);
  const inputId = useId();
  const inputRef = useRef<HTMLInputElement | null>(null);

  const resetAll = () => {
    setQuery('');
    setResult(INITIAL);
    setAttending({});
    setSubmitted(null);
    setSearching(false);
    window.setTimeout(() => inputRef.current?.focus(), 40);
  };

  const hydrateAttending = (group: InvitationGroup, hitGuest?: string) => {
    const next: Record<string, boolean> = {};
    for (const name of group.guests) {
      next[name] = hitGuest ? name === hitGuest : false;
    }
    setAttending(next);
  };

  const pickGroup = (group: InvitationGroup) => {
    setResult({ kind: 'found', group, hitGuest: group.primaryName });
    hydrateAttending(group);
    announce(`Convite encontrado: ${group.displayLabel}.`);
  };

  const runSearch = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const q = query.trim();
    if (!q) {
      setResult(INITIAL);
      return;
    }
    setSearching(true);
    announce('Localizando seu convite…');
    window.setTimeout(() => {
      const r = searchInvitation(q);
      setResult(r);
      setSearching(false);
      if (r.kind === 'found') {
        hydrateAttending(r.group, r.hitGuest);
        announce(`Convite localizado para ${r.group.displayLabel}.`);
      } else if (r.kind === 'ambiguous') {
        setAttending({});
        announce(`Encontramos ${r.groups.length} convites parecidos.`);
      } else if (r.kind === 'not-found') {
        setAttending({});
        announce('Não encontramos esse nome.');
      }
    }, 280);
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (result.kind !== 'found') return;
    const payload = buildPayload(result.group, query, attending);
    setSubmitted(payload);
    announce('Confirmação registrada nesta experiência de teste.');
  };

  const attendingCount = useMemo(
    () => Object.values(attending).filter(Boolean).length,
    [attending],
  );

  return (
    <section
      id="confirmar-presenca"
      aria-labelledby="confirmar-presenca-heading"
      className="bg-paper text-ink py-[var(--space-section)]"
    >
      <div className="max-w-editorial mx-auto px-5 md:px-10">
        <Reveal>
          <p className="text-eyebrow uppercase text-ink-muted mb-4">Confirmar Presença</p>
        </Reveal>
        <Reveal delay={0.05}>
          <h2
            id="confirmar-presenca-heading"
            className="font-display text-display-lg tracking-tight max-w-editorial"
          >
            Quem vai nos acompanhar?
          </h2>
        </Reveal>
        <Reveal delay={0.12} className="mt-6 md:mt-8">
          <p className="text-ink-soft text-lg leading-relaxed max-w-measure">
            Digite seu nome como está no convite para localizarmos sua família. Só as pessoas
            convidadas aparecem na lista — assim garantimos um dia tranquilo para todo mundo.
          </p>
        </Reveal>

        <div className="mt-10 grid gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] items-start">
          <Reveal>
            <form
              onSubmit={runSearch}
              className="bg-paper-warm rounded-card border border-ink/10 p-6 md:p-8 shadow-card"
              aria-describedby={`${inputId}-help`}
              noValidate
            >
              <label
                htmlFor={inputId}
                className="block text-eyebrow uppercase text-ink-muted mb-2"
              >
                Digite seu nome para localizar seu convite
              </label>
              <p id={`${inputId}-help`} className="text-sm text-ink-muted mb-4">
                Pode ser o seu nome ou o de qualquer pessoa do seu convite.
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <input
                  ref={inputRef}
                  id={inputId}
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Ex.: Amanda Ribeiro"
                  autoComplete="name"
                  spellCheck={false}
                  className="flex-1 h-12 px-4 rounded-full bg-paper border border-ink/15 text-ink placeholder:text-ink-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember focus-visible:ring-offset-2 focus-visible:ring-offset-paper-warm"
                />
                <button
                  type="submit"
                  disabled={searching || query.trim().length === 0}
                  className="inline-flex items-center justify-center rounded-full bg-ink text-paper px-6 h-12 text-sm font-medium transition-transform duration-[var(--dur-fast)] ease-editorial hover:-translate-y-[1px] disabled:opacity-50 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember focus-visible:ring-offset-2 focus-visible:ring-offset-paper-warm"
                >
                  {searching ? 'Localizando…' : 'Localizar convite'}
                </button>
              </div>
              <p className="mt-4 text-xs text-ink-muted italic">
                Base de convidados de exemplo para demonstração. Antes do casamento, a lista será
                substituída pelo cadastro real.
              </p>
            </form>
          </Reveal>

          <div className="min-h-[18rem]">
            {searching ? (
              <div className="p-6 md:p-8 rounded-card border border-ink/10 bg-paper">
                <p className="text-ink-soft">Localizando seu convite…</p>
              </div>
            ) : submitted ? (
              <SubmittedPanel payload={submitted} onReset={resetAll} />
            ) : result.kind === 'found' ? (
              <ConfirmList
                group={result.group}
                attending={attending}
                setAttending={setAttending}
                onSubmit={handleSubmit}
                onReset={resetAll}
                attendingCount={attendingCount}
              />
            ) : result.kind === 'ambiguous' ? (
              <AmbiguousPicker groups={result.groups} onPick={pickGroup} />
            ) : result.kind === 'not-found' ? (
              <NotFoundPanel query={result.query} onRetry={resetAll} />
            ) : (
              <EmptyHint />
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function EmptyHint() {
  return (
    <div className="p-6 md:p-8 rounded-card border border-dashed border-ink/20 bg-paper-warm/40">
      <p className="text-eyebrow uppercase text-ink-muted mb-2">Aguardando busca</p>
      <p className="text-ink-soft">
        Assim que você digitar um nome, mostramos aqui apenas as pessoas convidadas do seu grupo
        para você confirmar.
      </p>
    </div>
  );
}

function ConfirmList({
  group,
  attending,
  setAttending,
  onSubmit,
  onReset,
  attendingCount,
}: {
  group: InvitationGroup;
  attending: Record<string, boolean>;
  setAttending: (updater: Record<string, boolean>) => void;
  onSubmit: (e: FormEvent<HTMLFormElement>) => void;
  onReset: () => void;
  attendingCount: number;
}) {
  const toggle = (name: string) => {
    setAttending({ ...attending, [name]: !attending[name] });
  };

  return (
    <form onSubmit={onSubmit} className="p-6 md:p-8 rounded-card border border-ink/10 bg-paper shadow-card">
      <p className="text-eyebrow uppercase text-ink-muted mb-2">{group.displayLabel}</p>
      <h3 className="font-display text-xl md:text-2xl tracking-tight">
        Confirme quais convidados do seu convite irão comparecer:
      </h3>
      <p className="mt-2 text-sm text-ink-muted">{group.note}</p>

      <fieldset className="mt-6 flex flex-col gap-2">
        <legend className="visually-hidden">Convidados do grupo {group.displayLabel}</legend>
        {group.guests.map((name) => {
          const checked = Boolean(attending[name]);
          return (
            <label
              key={name}
              className={[
                'flex items-center gap-3 p-3 rounded-card border transition-colors duration-[var(--dur-fast)] ease-editorial cursor-pointer',
                checked
                  ? 'border-ink bg-paper-warm'
                  : 'border-ink/15 hover:border-ink/40',
              ].join(' ')}
            >
              <input
                type="checkbox"
                checked={checked}
                onChange={() => toggle(name)}
                className="w-5 h-5 rounded border-ink/30 text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember focus-visible:ring-offset-2 focus-visible:ring-offset-paper"
              />
              <span className="font-display text-lg">{name}</span>
            </label>
          );
        })}
      </fieldset>

      <p className="mt-5 text-sm text-ink-muted">
        {attendingCount > 0
          ? `${attendingCount} de ${group.guests.length} convidado${
              attendingCount === 1 ? '' : 's'
            } marcado${attendingCount === 1 ? '' : 's'} como presente.`
          : 'Nenhum convidado marcado ainda. Você pode confirmar ausência enviando a lista em branco.'}
      </p>

      <div className="mt-6 flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between">
        <button
          type="button"
          onClick={onReset}
          className="inline-flex items-center justify-center rounded-full border border-ink/20 text-ink px-5 py-3 text-sm font-medium hover:border-ink/50 transition-colors duration-[var(--dur-fast)] ease-editorial"
        >
          Buscar outro convite
        </button>
        <button
          type="submit"
          className="inline-flex items-center justify-center rounded-full bg-ink text-paper px-6 py-3 text-sm font-medium transition-transform duration-[var(--dur-fast)] ease-editorial hover:-translate-y-[1px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember focus-visible:ring-offset-2 focus-visible:ring-offset-paper"
        >
          Enviar confirmação
        </button>
      </div>
    </form>
  );
}

function AmbiguousPicker({
  groups,
  onPick,
}: {
  groups: InvitationGroup[];
  onPick: (group: InvitationGroup) => void;
}) {
  return (
    <div className="p-6 md:p-8 rounded-card border border-ink/10 bg-paper shadow-card">
      <p className="text-eyebrow uppercase text-ink-muted mb-2">Mais de um convite</p>
      <h3 className="font-display text-xl md:text-2xl tracking-tight">
        Encontramos mais de um convite parecido. Selecione o seu grupo para continuar.
      </h3>
      <ul className="mt-5 flex flex-col gap-2">
        {groups.map((group) => (
          <li key={group.id}>
            <button
              type="button"
              onClick={() => onPick(group)}
              className="w-full text-left p-4 rounded-card border border-ink/15 hover:border-ink/50 transition-colors duration-[var(--dur-fast)] ease-editorial focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember focus-visible:ring-offset-2 focus-visible:ring-offset-paper"
            >
              <p className="font-display text-lg">{group.displayLabel}</p>
              <p className="text-sm text-ink-muted">
                {group.note} · {group.guests.length} pessoa
                {group.guests.length === 1 ? '' : 's'} no convite
              </p>
            </button>
          </li>
        ))}
      </ul>
      <p className="mt-5 text-xs text-ink-muted italic">
        Por segurança, mostramos apenas o rótulo de cada família — os nomes aparecem ao escolher.
      </p>
    </div>
  );
}

function NotFoundPanel({ query, onRetry }: { query: string; onRetry: () => void }) {
  return (
    <div className="p-6 md:p-8 rounded-card border border-ink/10 bg-paper shadow-card">
      <p className="text-eyebrow uppercase text-ink-muted mb-2">Não encontramos</p>
      <h3 className="font-display text-xl md:text-2xl tracking-tight">
        Não encontramos esse nome.
      </h3>
      <p className="mt-3 text-ink-soft">
        Confira a grafia ou fale com a gente pelo e-mail{' '}
        <a
          href={`mailto:${rsvpContactEmail}`}
          className="underline underline-offset-4 decoration-ink/30 hover:decoration-ink"
        >
          {rsvpContactEmail}
        </a>
        .
      </p>
      {query ? (
        <p className="mt-2 text-xs text-ink-muted">
          Busca feita por: <span className="font-medium text-ink">{query}</span>
        </p>
      ) : null}
      <button
        type="button"
        onClick={onRetry}
        className="mt-5 inline-flex items-center justify-center rounded-full border border-ink/20 text-ink px-5 py-3 text-sm font-medium hover:border-ink/50 transition-colors duration-[var(--dur-fast)] ease-editorial"
      >
        Tentar novamente
      </button>
    </div>
  );
}

function SubmittedPanel({ payload, onReset }: { payload: RsvpPayload; onReset: () => void }) {
  const attending = payload.confirmations.filter((c) => c.attending);
  const absent = payload.confirmations.filter((c) => !c.attending);
  return (
    <div className="p-6 md:p-8 rounded-card border border-ink/10 bg-paper shadow-card">
      <p className="text-eyebrow uppercase text-ember mb-2">Confirmação registrada</p>
      <h3 className="font-display text-xl md:text-2xl tracking-tight">
        Confirmação registrada nesta experiência de teste.
      </h3>
      <p className="mt-2 text-sm text-ink-muted">
        A integração final será conectada ao sistema de convidados.
      </p>

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <div>
          <p className="text-eyebrow uppercase text-ink-muted mb-2">Confirmados</p>
          {attending.length === 0 ? (
            <p className="text-sm text-ink-muted">Nenhum nome marcado.</p>
          ) : (
            <ul className="flex flex-col gap-1.5">
              {attending.map((c) => (
                <li key={c.name} className="font-display text-lg">
                  {c.name}
                </li>
              ))}
            </ul>
          )}
        </div>
        <div>
          <p className="text-eyebrow uppercase text-ink-muted mb-2">Não vão</p>
          {absent.length === 0 ? (
            <p className="text-sm text-ink-muted">Todos os nomes foram confirmados.</p>
          ) : (
            <ul className="flex flex-col gap-1.5">
              {absent.map((c) => (
                <li key={c.name} className="font-display text-lg text-ink-muted line-through decoration-ink/30">
                  {c.name}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      <button
        type="button"
        onClick={onReset}
        className="mt-6 inline-flex items-center justify-center rounded-full border border-ink/20 text-ink px-5 py-3 text-sm font-medium hover:border-ink/50 transition-colors duration-[var(--dur-fast)] ease-editorial"
      >
        Buscar outro convite
      </button>
    </div>
  );
}
