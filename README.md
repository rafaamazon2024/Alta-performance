# Alta Performance

Aplicativo web (PWA) para transformar conhecimento em comportamento por meio de estudo, comunicação, memorização, aplicação e revisão.

## Funcionalidades

- **Estudos** — módulo de 7 dias com conteúdo pedagógico, flashcards, recall ativo, revisões espaçadas e quadro kanban
- **Hábitos** — acompanhamento diário de rotinas
- **Projetos** — organização de iniciativas em andamento
- **Saúde** — registro de indicadores pessoais
- **Comunicação** — exercícios de explicação e clareza
- **Revisão semanal** — consolidação do progresso
- **Assistente de IA** — responde com base nos dados reais do app, usando OpenAI (GPT-4o mini) ou Gemini, com escolha automática de provedor
- **Rádio** — player de estações para foco durante o estudo
- **PWA** — instalável no celular e no desktop, com service worker

## Stack

React 19 · TypeScript · Vite 6 · Tailwind CSS 4 · Express (dev) · Serverless Functions (produção) · Recharts · Motion

## Rodando localmente

**Pré-requisitos:** Node.js 20+

1. Instale as dependências:

   ```bash
   npm install
   ```

2. Crie um arquivo `.env` na raiz a partir do `.env.example` e preencha as chaves:

   ```
   OPENAI_API_KEY="sua-chave-openai"
   GEMINI_API_KEY="sua-chave-gemini"
   ```

   As chaves ficam **apenas no servidor** — nunca são expostas ao navegador. Sem elas o app funciona normalmente, só o Assistente de IA retorna aviso de chave ausente.

3. Suba o servidor de desenvolvimento:

   ```bash
   npm run dev
   ```

   Disponível em http://localhost:3000

## Scripts

| Comando | O que faz |
| --- | --- |
| `npm run dev` | Servidor Express + Vite em modo desenvolvimento |
| `npm run build` | Build do front (`dist/`) e do servidor (`dist/server.cjs`) |
| `npm start` | Roda o build de produção localmente |
| `npm run lint` | Checagem de tipos (`tsc --noEmit`) |

## Deploy na Vercel

O projeto já está configurado (`vercel.json`). Em produção o front é servido como site estático e as rotas de IA rodam como Serverless Functions:

- `api/ai/openai.ts` → `POST /api/ai/openai`
- `api/ai/gemini.ts` → `POST /api/ai/gemini`

A lógica das duas fica em `api/_lib/aiHandlers.ts`, compartilhada com o `server.ts` do ambiente local — não existe código duplicado entre dev e produção.

Para publicar:

1. Importe o repositório em https://vercel.com/new
2. Em **Environment Variables**, adicione `OPENAI_API_KEY` e `GEMINI_API_KEY`
3. Deploy

## Estrutura

```
api/
  _lib/aiHandlers.ts     lógica dos provedores de IA (compartilhada)
  ai/openai.ts           serverless function — OpenAI
  ai/gemini.ts           serverless function — Gemini
public/                  manifest, ícone e service worker do PWA
server.ts                servidor Express para desenvolvimento local
src/
  components/            telas, modais, layout, estudo e rádio
  context/               estado global (app e rádio)
  data/                  dados iniciais e base de conhecimento
  services/              serviços de IA e montagem de contexto
  types/                 tipagens compartilhadas
```
