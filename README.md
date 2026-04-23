# Brida e Max — Site do Casamento (S14)

Shell de página único (Step 03). Seções 04–09 preenchem o conteúdo interno.

## Requisitos

- Node 20+
- npm 10+

## Rodar localmente

```bash
npm install
npm run dev
```

Abra a URL que o Vite imprimir.

## Build

```bash
npm run build
npm run preview
```

## Estrutura

- `src/components/layout/` — nav, skip link, rodapé, RSVP fixa no mobile.
- `src/components/primitives/` — carrossel global, reveal, botões, live region.
- `src/components/sections/` — 11 seções, stubs que os próximos passos preenchem.
- `src/data/site.ts` — conteúdo congelado (casal, evento, fornecedores, padrinhos, fotos).
- `src/styles/` — tokens, reset, regras do carrossel.
