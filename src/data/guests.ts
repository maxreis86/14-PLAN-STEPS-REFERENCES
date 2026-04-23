/**
 * DEV PLACEHOLDER guest data.
 *
 * Sample invitation groups inspired by the padrinhos/madrinhas lists from Step 01.
 * Full names, addresses, and family compositions are illustrative only — replace
 * this module with the real guest list before going live.
 */

export interface InvitationGroup {
  id: string;
  primaryName: string;
  displayLabel: string;
  note: string;
  guests: string[];
}

export const invitationGroups: InvitationGroup[] = [
  {
    id: 'grupo-amanda-e-cris',
    primaryName: 'Amanda e Cris',
    displayLabel: 'Família Amanda e Cristiano',
    note: 'Casal padrinho do Max',
    guests: ['Amanda Ribeiro', 'Cristiano Ribeiro'],
  },
  {
    id: 'grupo-fabi-e-fernando',
    primaryName: 'Fabi e Fernando',
    displayLabel: 'Família Fabiana e Fernando',
    note: 'Casal padrinho do Max',
    guests: ['Fabiana Martins', 'Fernando Martins', 'Helena Martins'],
  },
  {
    id: 'grupo-tami-e-marcos',
    primaryName: 'Tami e Marcos',
    displayLabel: 'Casal Tamara e Marcos',
    note: 'Casal padrinho do Max',
    guests: ['Tamara Oliveira', 'Marcos Oliveira'],
  },
  {
    id: 'grupo-nilza-e-cerqueira',
    primaryName: 'Nilza e Cerqueira',
    displayLabel: 'Pais do noivo',
    note: 'Família do Max',
    guests: ['Nilza Reis', 'Cerqueira Reis'],
  },
  {
    id: 'grupo-debora-e-nael',
    primaryName: 'Débora e Nael',
    displayLabel: 'Família Débora e Nael',
    note: 'Casal padrinho da Brida',
    guests: ['Débora Santana', 'Nael Santana', 'Lara Santana'],
  },
  {
    id: 'grupo-ronaldo',
    primaryName: 'Ronaldo',
    displayLabel: 'Pai da noiva',
    note: 'Família da Brida',
    guests: ['Ronaldo Lima', 'Patrícia Lima'],
  },
  {
    id: 'grupo-cristiane-e-juliano',
    primaryName: 'Cristiane e Juliano',
    displayLabel: 'Mãe e padrasto da noiva',
    note: 'Família da Brida',
    guests: ['Cristiane Lima', 'Juliano Ferreira', 'Sofia Ferreira'],
  },
  {
    id: 'grupo-silva-familia',
    primaryName: 'Família Silva',
    displayLabel: 'Família Silva',
    note: 'Amigos do casal',
    guests: ['Paulo Silva', 'Cláudia Silva', 'Júlia Silva'],
  },
  {
    id: 'grupo-silva-casal',
    primaryName: 'Casal Silva',
    displayLabel: 'Casal Silva',
    note: 'Amigos do casal',
    guests: ['Roberto Silva', 'Marta Silva'],
  },
];

function normalize(s: string): string {
  return s
    .normalize('NFD')
    .replace(/\p{Mn}/gu, '')
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .trim();
}

function tokenize(s: string): string[] {
  return normalize(s).split(' ').filter(Boolean);
}

/**
 * Reverse index: every normalized guest name → group id.
 * Derived, not hand-maintained. Multiple groups may contain a guest with the
 * same normalized name; the index stores a list per key.
 */
export const guestNameIndex: Record<string, string[]> = (() => {
  const out: Record<string, string[]> = {};
  for (const group of invitationGroups) {
    for (const name of group.guests) {
      const key = normalize(name);
      if (!out[key]) out[key] = [];
      if (!out[key].includes(group.id)) out[key].push(group.id);
    }
  }
  return out;
})();

function levenshtein(a: string, b: string): number {
  const m = a.length;
  const n = b.length;
  if (m === 0) return n;
  if (n === 0) return m;
  let prev = new Array<number>(n + 1);
  let curr = new Array<number>(n + 1);
  for (let j = 0; j <= n; j++) prev[j] = j;
  for (let i = 1; i <= m; i++) {
    curr[0] = i;
    for (let j = 1; j <= n; j++) {
      if (a[i - 1] === b[j - 1]) curr[j] = prev[j - 1];
      else curr[j] = 1 + Math.min(prev[j], curr[j - 1], prev[j - 1]);
    }
    [prev, curr] = [curr, prev];
  }
  return prev[n];
}

export type SearchResult =
  | { kind: 'empty' }
  | { kind: 'found'; group: InvitationGroup; hitGuest: string }
  | { kind: 'ambiguous'; groups: InvitationGroup[] }
  | { kind: 'not-found'; query: string };

interface Match {
  group: InvitationGroup;
  hitGuest: string;
  strength: number;
}

function resolve(matches: Map<string, Match>, query: string): SearchResult | null {
  if (matches.size === 1) {
    const only = matches.values().next().value as Match;
    return { kind: 'found', group: only.group, hitGuest: only.hitGuest };
  }
  if (matches.size > 1) {
    return { kind: 'ambiguous', groups: Array.from(matches.values()).map((m) => m.group) };
  }
  void query;
  return null;
}

export function searchInvitation(rawQuery: string): SearchResult {
  const q = normalize(rawQuery);
  if (!q) return { kind: 'empty' };
  const qTokens = tokenize(rawQuery);

  const exact = new Map<string, Match>();
  for (const group of invitationGroups) {
    for (const name of group.guests) {
      if (normalize(name) === q) {
        if (!exact.has(group.id)) {
          exact.set(group.id, { group, hitGuest: name, strength: 2 });
        }
      }
    }
  }
  const exactResult = resolve(exact, rawQuery);
  if (exactResult) return exactResult;

  const tokenMatch = new Map<string, Match>();
  for (const group of invitationGroups) {
    for (const name of group.guests) {
      const nameTokens = tokenize(name);
      if (qTokens.every((t) => nameTokens.includes(t))) {
        if (!tokenMatch.has(group.id)) {
          tokenMatch.set(group.id, { group, hitGuest: name, strength: 1 });
        }
      }
    }
  }
  const tokenResult = resolve(tokenMatch, rawQuery);
  if (tokenResult) return tokenResult;

  const fuzzy = new Map<string, Match>();
  for (const group of invitationGroups) {
    for (const name of group.guests) {
      const nameTokens = tokenize(name);
      const allFuzzy = qTokens.every((qt) =>
        nameTokens.some((nt) => {
          if (nt === qt) return true;
          if (qt.length < 3 || nt.length < 3) return false;
          if (Math.abs(nt.length - qt.length) > 1) return false;
          return levenshtein(nt, qt) <= 1;
        }),
      );
      if (allFuzzy) {
        if (!fuzzy.has(group.id)) {
          fuzzy.set(group.id, { group, hitGuest: name, strength: 0.5 });
        }
      }
    }
  }
  const fuzzyResult = resolve(fuzzy, rawQuery);
  if (fuzzyResult) return fuzzyResult;

  return { kind: 'not-found', query: rawQuery.trim() };
}

export interface RsvpConfirmation {
  name: string;
  attending: boolean;
}

export interface RsvpPayload {
  invitationGroupId: string;
  searchedName: string;
  confirmations: RsvpConfirmation[];
  submittedAt: string;
}

export function buildPayload(
  group: InvitationGroup,
  searchedName: string,
  attending: Record<string, boolean>,
): RsvpPayload {
  return {
    invitationGroupId: group.id,
    searchedName: searchedName.trim(),
    confirmations: group.guests.map((name) => ({
      name,
      attending: Boolean(attending[name]),
    })),
    submittedAt: new Date().toISOString(),
  };
}

export const rsvpContactEmail = 'casamento@brimax.life';
