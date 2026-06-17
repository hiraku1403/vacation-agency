# Horizonte — Portal de Viagens (Next.js)

Portal de viagens com listagem e detalhes de destinos turísticos.

## Tecnologias

| Tecnologia | Uso |
|---|---|
| Next.js 15 (App Router) | Framework React com roteamento baseado em arquivos |
| TypeScript | Tipagem estática (interfaces de dados e props) |
| CSS Modules | Estilização com escopo por componente |

## Estrutura

```
src/
├── app/
│   ├── layout.tsx               ← Root layout (envolve com Layout component)
│   ├── page.tsx                 ← Página inicial /
│   ├── page.module.css
│   ├── globals.css
│   └── destinos/
│       ├── page.tsx             ← Rota /destinos (listagem)
│       ├── page.module.css
│       └── [id]/
│           ├── page.tsx         ← Rota dinâmica /destinos/:id
│           └── page.module.css
├── components/
│   ├── Layout/
│   │   ├── Layout.tsx           ← Header + Footer + next/link
│   │   └── Layout.module.css
│   └── CardDestino/
│       ├── CardDestino.tsx      ← Card com nome e imagem do destino
│       └── CardDestino.module.css
└── data/
    └── destinos.ts              ← Array local com 6 destinos tipados
```

## Como rodar

```bash
npm install
npm run dev
# http://localhost:3000
```

## Páginas

| URL | Descrição |
|---|---|
| `/` | Página inicial com hero e preview de destinos |
| `/destinos` | Listagem completa de 6 destinos |
| `/destinos/kyoto` | Detalhe de Kyoto |
| `/destinos/santorini` | Detalhe de Santorini |
| `/destinos/marrakech` | Detalhe de Marrakech |
| `/destinos/patagonia` | Detalhe da Patagônia |
| `/destinos/luang-prabang` | Detalhe de Luang Prabang |
| `/destinos/amalfi` | Detalhe da Costa Amalfitana |
