import type { CouplePhoto, NavItem, Padrinho, Vendor } from '../types/site';

export const couple = {
  brand: 'Brimax',
  visibleName: 'Brida e Max',
  bride: 'Brida',
  groom: 'Max',
} as const;

export const event = {
  venue: 'Buffet Tulipas - Unidade Villa Valentim',
  address: 'Rua Valentim Magalhães, 293 - São Paulo - SP',
  city: 'São Paulo',
  dateLabel: '06/12/2026',
  dateIso: '2026-12-06T15:00:00-03:00',
  timeLabel: '15:00',
} as const;

export const socials = {
  instagram: 'https://www.instagram.com/brimax.life/',
  youtube: 'https://www.youtube.com/@brimaxLife',
  email: 'casamento@brimax.life',
} as const;

export const vendors: Vendor[] = [
  { name: 'Anastacia Rocha Doces Finos', role: 'Doces finos', instagram: 'https://www.instagram.com/anastaciarochadoces/' },
  { name: 'BELA FLOR BUQUÊS', role: 'Buquês', instagram: 'https://www.instagram.com/belaflorbuques' },
  { name: 'Fernando Ribeiro Celebrante', role: 'Celebrante', instagram: 'https://www.instagram.com/fernandoribeirocelebrante/' },
  { name: 'Izabela Spacca Makeup', role: 'Makeup', instagram: 'https://www.instagram.com/izaspaccamakeup/' },
  { name: 'Tulipas Buffet', role: 'Buffet', instagram: 'https://www.instagram.com/tulipasbuffet/' },
  { name: 'Cinthia Rosenberg Assessoria', role: 'Assessoria', instagram: 'https://www.instagram.com/cinthia.rosenberg/' },
  { name: 'Bruno Franco Fotografia', role: 'Fotografia', instagram: 'https://www.instagram.com/brunofrancofotografia/' },
  { name: 'STORYMAKER MAVI', role: 'Storymaker', instagram: 'https://www.instagram.com/storymakermavi/' },
];

export const padrinhosMax: Padrinho[] = [
  { name: 'Amanda e Cris' },
  { name: 'Fabi e Fernando' },
  { name: 'Tami e Marcos' },
  { name: 'Elis e Son' },
  { name: 'Kelly e Sá' },
  { name: 'Lila e Welton' },
  { name: 'Nilza e Cerqueira (Pais do noivo)' },
];

export const padrinhosBrida: Padrinho[] = [
  { name: 'Débora e Nael' },
  { name: 'Nessa e Carlos' },
  { name: 'Nuza e Sid' },
  { name: 'Carol e Igor' },
  { name: 'Alice' },
  { name: 'Raquel' },
  { name: 'Julia' },
  { name: 'Drielly' },
  { name: 'Ronaldo (Pai da noiva)' },
  { name: 'Cristiane e Juliano (Mãe da noiva)' },
];

export interface PadrinhoGroup {
  id: string;
  label: string;
  heading: string;
  note?: string;
  names: string[];
}

export const padrinhoGroups: PadrinhoGroup[] = [
  {
    id: 'max',
    label: 'Padrinhos do Max',
    heading: 'Ao lado do Max.',
    note: 'As pessoas que o Max escolheu para caminhar junto até o altar.',
    names: padrinhosMax.map((p) => p.name),
  },
  {
    id: 'brida',
    label: 'Padrinhos da Brida',
    heading: 'Ao lado da Brida.',
    note: 'As pessoas que a Brida escolheu para caminhar junto até o altar.',
    names: padrinhosBrida.map((p) => p.name),
  },
  {
    id: 'familia',
    label: 'Família no altar',
    heading: 'Quem nos formou.',
    note: 'Pais e mães do noivo e da noiva — presença que atravessa toda a história.',
    names: [
      'Nilza e Cerqueira (Pais do noivo)',
      'Ronaldo (Pai da noiva)',
      'Cristiane e Juliano (Mãe da noiva)',
    ],
  },
];

const photoBase =
  'https://raw.githubusercontent.com/maxdez86/brimax-life-lovable/main/brimax-pictures';

export const couplePhotos: CouplePhoto[] = [
  '6.jpg',
  'IMG_20230828_102945.jpg',
  'IMG_20240111_102922.jpg',
  'IMG_20240908_210941.jpg',
  'IMG_20250412_133905.jpg',
  'IMG-20231217-WA0019.jpg',
  'IMG_20230828_110138.jpg',
  'IMG_20240112_131120.jpg',
  'IMG_20241123_171012.jpg',
  'IMG_20250412_134057.jpg',
  'IMG_20230723_195019.jpg',
  'IMG_20231029_142428.jpg',
  'IMG_20240203_181429.jpg',
  'IMG_20250309_065029.jpg',
  'IMG_20250412_134211.jpg',
  'IMG_20230805_200455.jpg',
  'IMG_20231202_125756.jpg',
  'IMG_20240204_151947.jpg',
  'IMG_20250412_133742.jpg',
  'Screenshot_2023-06-28-01-38-07-563_com.google.android.apps.docs.jpg',
].map((file) => ({
  url: `${photoBase}/${file}`,
  allowedUses: ['hero', 'historia', 'pre-wedding', 'couple-subject-anywhere'],
}));

export const navItems: NavItem[] = [
  { anchor: '#inicio', label: 'Início' },
  { anchor: '#historia', label: 'História' },
  { anchor: '#local', label: 'Local' },
  { anchor: '#padrinhos', label: 'Padrinhos' },
  { anchor: '#fornecedores', label: 'Fornecedores' },
  { anchor: '#presentes', label: 'Presentes' },
  { anchor: '#confirmar-presenca', label: 'Confirmar Presença', primary: true },
];

export interface StoryChapter {
  number: string;
  title: string;
  paragraph: string;
  photoUrl: string;
  imageAlt: string;
}

export const storyChapters: StoryChapter[] = [
  {
    number: '01',
    title: 'A aula de teatro',
    paragraph:
      'Brida e Max se conheceram em uma aula de teatro. O primeiro encontro aconteceu no palco, antes mesmo de ser ensaio.',
    photoUrl: couplePhotos[1].url,
    imageAlt: 'Brida e Max juntos em um momento cotidiano.',
  },
  {
    number: '02',
    title: 'Par romântico em cena',
    paragraph:
      'Pouco depois, foram escalados como o par romântico de uma peça. As falas eram de ficção, a química já era real.',
    photoUrl: couplePhotos[2].url,
    imageAlt: 'Brida e Max, retrato a dois.',
  },
  {
    number: '03',
    title: 'O primeiro beijo',
    paragraph:
      'Durante um ensaio, entre uma marcação e outra, aconteceu o primeiro beijo — um daqueles que saem do roteiro.',
    photoUrl: couplePhotos[3].url,
    imageAlt: 'Brida e Max em close afetuoso.',
  },
  {
    number: '04',
    title: 'Depois da cortina',
    paragraph:
      'Quando a peça terminou e a cortina baixou, eles decidiram continuar a história fora do palco. Começaram a namorar.',
    photoUrl: couplePhotos[4].url,
    imageAlt: 'Brida e Max sorrindo juntos.',
  },
  {
    number: '05',
    title: 'Belo Horizonte',
    paragraph:
      'O pedido oficial de namoro aconteceu em uma viagem a Belo Horizonte, no dia de um jogo de futebol que nenhum dos dois esquece.',
    photoUrl: couplePhotos[5].url,
    imageAlt: 'Brida e Max em viagem.',
  },
  {
    number: '06',
    title: 'Mais de 12 viagens',
    paragraph:
      'De lá pra cá, já foram mais de doze viagens juntos — estradas, aeroportos e pequenas cidades que agora fazem parte da rotina dos dois.',
    photoUrl: couplePhotos[6].url,
    imageAlt: 'Brida e Max em uma das viagens a dois.',
  },
  {
    number: '07',
    title: 'O pedido nas alturas',
    paragraph:
      'O pedido de casamento veio lá em cima: dentro de um balão, com o chão distante e um sim que fica na memória.',
    photoUrl: couplePhotos[7].url,
    imageAlt: 'Brida e Max em um momento marcante do casal.',
  },
];

export interface PreWeddingPhoto {
  slot: string;
  url: string;
  caption: string;
  alt: string;
}

export const preWeddingPhotos: PreWeddingPhoto[] = couplePhotos.slice(8).map((photo, i) => {
  const n = String(i + 1).padStart(2, '0');
  return {
    slot: `Foto pré-wedding ${n}`,
    url: photo.url,
    caption: `Registro ${n} — atmosfera do caminho até o casamento.`,
    alt: `Brida e Max, registro ${n} do ensaio e memórias pré-casamento.`,
  };
});

export type GiftIllustration =
  | 'mixer'
  | 'pan'
  | 'dinnerware'
  | 'vacuum'
  | 'bed'
  | 'towel'
  | 'frame'
  | 'candle'
  | 'tea';

export interface Gift {
  id: string;
  name: string;
  description: string;
  illustration: GiftIllustration;
  totalValue: number;
  fractional: boolean;
  partValue: number | null;
  totalParts: number | null;
  partsFunded: number | null;
  fullyFunded: boolean;
}

export const gifts: Gift[] = [
  {
    id: 'presente-06',
    name: 'Jogo de Toalhas',
    description: 'Toalhas macias para o novo lar.',
    illustration: 'towel',
    totalValue: 150,
    fractional: false,
    partValue: null,
    totalParts: null,
    partsFunded: null,
    fullyFunded: false,
  },
  {
    id: 'presente-07',
    name: 'Porta-retratos',
    description: 'Para guardar memórias em destaque.',
    illustration: 'frame',
    totalValue: 80,
    fractional: false,
    partValue: null,
    totalParts: null,
    partsFunded: null,
    fullyFunded: false,
  },
  {
    id: 'presente-08',
    name: 'Vela decorativa',
    description: 'Para as noites calmas em casa.',
    illustration: 'candle',
    totalValue: 60,
    fractional: false,
    partValue: null,
    totalParts: null,
    partsFunded: null,
    fullyFunded: false,
  },
  {
    id: 'presente-01',
    name: 'Robô de Cozinha',
    description: 'Para o dia a dia mais prático.',
    illustration: 'mixer',
    totalValue: 1200,
    fractional: true,
    partValue: 60,
    totalParts: 20,
    partsFunded: 0,
    fullyFunded: false,
  },
  {
    id: 'presente-02',
    name: 'Jogo de Panelas',
    description: 'Para experimentar receitas em casa.',
    illustration: 'pan',
    totalValue: 800,
    fractional: true,
    partValue: 50,
    totalParts: 16,
    partsFunded: 5,
    fullyFunded: false,
  },
  {
    id: 'presente-03',
    name: 'Aparelho de Jantar',
    description: 'Para receber amigos com capricho.',
    illustration: 'dinnerware',
    totalValue: 600,
    fractional: true,
    partValue: 50,
    totalParts: 12,
    partsFunded: 4,
    fullyFunded: false,
  },
  {
    id: 'presente-04',
    name: 'Aspirador Robô',
    description: 'Para o tempo sobrar para outras coisas.',
    illustration: 'vacuum',
    totalValue: 500,
    fractional: true,
    partValue: 50,
    totalParts: 10,
    partsFunded: 8,
    fullyFunded: false,
  },
  {
    id: 'presente-05',
    name: 'Jogo de Cama King',
    description: 'Para noites mais confortáveis.',
    illustration: 'bed',
    totalValue: 350,
    fractional: true,
    partValue: 50,
    totalParts: 7,
    partsFunded: 7,
    fullyFunded: true,
  },
  {
    id: 'presente-09',
    name: 'Kit Chá da Tarde',
    description: 'Para pausas compartilhadas.',
    illustration: 'tea',
    totalValue: 180,
    fractional: false,
    partValue: null,
    totalParts: null,
    partsFunded: null,
    fullyFunded: true,
  },
];

export function isGiftFullyFunded(gift: Gift): boolean {
  if (gift.fullyFunded) return true;
  if (gift.fractional && gift.totalParts != null && gift.partsFunded != null) {
    return gift.partsFunded >= gift.totalParts;
  }
  return false;
}

export function giftFundedPercent(gift: Gift): number {
  if (!gift.fractional || gift.totalParts == null || gift.partsFunded == null) {
    return isGiftFullyFunded(gift) ? 100 : 0;
  }
  if (gift.totalParts === 0) return 0;
  return Math.round((gift.partsFunded / gift.totalParts) * 100);
}

/**
 * Required carousel sort:
 * 1. Available non-fractional
 * 2. Available fractional (0% funded)
 * 3. Partially funded fractional (ascending by funded %)
 * 4. Fully funded (last)
 */
export function sortGifts(list: Gift[]): Gift[] {
  const bucket = (g: Gift): number => {
    const full = isGiftFullyFunded(g);
    if (full) return 3;
    if (!g.fractional) return 0;
    if ((g.partsFunded ?? 0) === 0) return 1;
    return 2;
  };
  return [...list].sort((a, b) => {
    const ba = bucket(a);
    const bb = bucket(b);
    if (ba !== bb) return ba - bb;
    if (ba === 2) return giftFundedPercent(a) - giftFundedPercent(b);
    return 0;
  });
}

export interface FaqEntry {
  topic: string;
  question: string;
  answer: string;
}

export const faqEntries: FaqEntry[] = [
  {
    topic: 'Horário',
    question: 'Qual é o horário da cerimônia?',
    answer:
      'A cerimônia começa às 15h do dia 06 de dezembro de 2026. Recomendamos chegar com cerca de 30 minutos de antecedência para acomodação tranquila.',
  },
  {
    topic: 'Local',
    question: 'Onde será o casamento?',
    answer:
      'No Buffet Tulipas — Unidade Villa Valentim, Rua Valentim Magalhães, 293 — São Paulo/SP. A recepção acontece no mesmo espaço, logo após a cerimônia.',
  },
  {
    topic: 'RSVP',
    question: 'Como confirmo minha presença?',
    answer:
      'No bloco Confirmar Presença, digite seu nome — ou o de qualquer pessoa do seu convite — para localizarmos sua família. Depois, marque na lista quem irá comparecer. A confirmação aparece só com os nomes que já fazem parte do seu convite.',
  },
  {
    topic: 'Convidados',
    question: 'Posso levar alguém que não está no convite?',
    answer:
      'Para mantermos a organização do evento, a confirmação mostra apenas os nomes que já fazem parte do seu convite. Caso tenha alguma dúvida, fale com a gente pelo e-mail casamento@brimax.life.',
  },
  {
    topic: 'Presentes',
    question: 'Como funciona a lista de presentes?',
    answer:
      'Preparamos uma seleção com presentes individuais e presentes em cotas — você escolhe quantas cotas quiser contribuir, no seu ritmo. O link para a lista completa com pagamento ficará disponível em breve.',
  },
  {
    topic: 'Traje',
    question: 'Existe sugestão de traje?',
    answer:
      'Traje esporte fino. A cerimônia é no fim da tarde, em ambiente coberto — fique à vontade para escolher peças confortáveis dentro dessa pegada.',
  },
  {
    topic: 'Contato',
    question: 'Com quem falo se tiver alguma dúvida?',
    answer:
      'Fale com a gente pelo e-mail casamento@brimax.life. Também respondemos dúvidas pelo Instagram @brimax.life.',
  },
  {
    topic: 'Acessibilidade',
    question: 'O local tem acesso fácil para convidados com mobilidade reduzida?',
    answer:
      'O Buffet Tulipas conta com acesso acessível na entrada principal. Se alguém do seu convite precisar de suporte extra, nos avise pelo e-mail casamento@brimax.life para organizarmos com a equipe do espaço.',
  },
];

export const sectionsOrder: ReadonlyArray<{ id: string; label: string; step: string }> = [
  { id: 'inicio', label: 'Início', step: '04' },
  { id: 'contagem', label: 'Contagem Regressiva', step: '04' },
  { id: 'historia', label: 'Nossa História', step: '05' },
  { id: 'pre-wedding', label: 'Pré-Wedding', step: '05' },
  { id: 'local', label: 'Local da Cerimônia', step: '04' },
  { id: 'padrinhos', label: 'Padrinhos e Madrinhas', step: '06' },
  { id: 'fornecedores', label: 'Fornecedores', step: '06' },
  { id: 'presentes', label: 'Lista de Presentes', step: '07' },
  { id: 'confirmar-presenca', label: 'Confirmar Presença', step: '08' },
  { id: 'faq', label: 'Perguntas Frequentes', step: '09' },
];
