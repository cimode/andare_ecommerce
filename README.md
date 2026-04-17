# Andare Ecommerce (Redesign)

Modern React + Vite redesign of [andare.com.co](https://www.andare.com.co),
deployed on **AWS Amplify Hosting**.

> Demo-only: no auth, no checkout — focus is a modern, fast browsing/search UX
> on top of the curated Andare product API.

## Stack

- **React 19** + **TypeScript**
- **Vite 8** (build tool)
- **Tailwind CSS v4** via `@tailwindcss/vite` (no config file — CSS-first theme)
- **shadcn/ui** conventions (`components.json` + `@/components/ui`)
- **React Router v7** (client-side routing)
- **Context API** for theme (dark/light) and shared UI state
- **lucide-react** for icons

## Getting started

```bash
nvm use            # pins Node 20 (matches Amplify build image)
npm install
cp .env.example .env.local   # already present for local dev
npm run dev        # http://localhost:5173
```

### Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Vite dev server with HMR |
| `npm run build` | `tsc -b` + `vite build` → `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint |

## API

Source: **Andare Curated Catalog API** — OpenAPI at
`https://r0xkxq09vi.execute-api.us-east-1.amazonaws.com/redoc`.

| Method | Path | Purpose |
|---|---|---|
| GET | `/api/v1/products` | Paginated list, filtered by `gender`, `category`, `tipo`, `estilo`, `brand` |
| GET | `/api/v1/products/search` | Semantic/vector search (`q`, `limit`, `gender`, `category`) |
| GET | `/api/v1/products/{id}` | Product detail (images, sizes, taxonomy labels) |
| GET | `/api/v1/taxonomy` | Full 5-dimension taxonomy tree |

Thin typed client lives in [`src/api/`](./src/api).

## Deploy on AWS Amplify

1. Push this repo to GitHub.
2. In the Amplify console: **New app → Host web app → Connect GitHub**.
3. Amplify auto-detects the included [`amplify.yml`](./amplify.yml).
4. Build image: **Amazon Linux 2023** with Node 20 (pinned via `.nvmrc` and `nvm use 20`).
5. **Leave `VITE_API_BASE_URL` empty** (or unset). The app uses same-origin
   `/api/*` requests to avoid CORS — see "API rewrites" below.

### API rewrites (required once, in the Amplify Console)

The Andare catalog API doesn't send CORS headers, so we proxy `/api/*` to it.

In **Amplify Console → App settings → Rewrites and redirects**, add a rule
**above** the SPA fallback:

| Source | Target | Type |
|---|---|---|
| `/api/<*>` | `https://r0xkxq09vi.execute-api.us-east-1.amazonaws.com/api/<*>` | `200 (Rewrite)` |
| `/<*>`     | `/index.html` | `404-200 (Rewrite)` |

Locally, [`vite.config.ts`](./vite.config.ts) already proxies `/api` to the
upstream during `npm run dev`.

SPA fallback for the built site is handled by [`public/_redirects`](./public/_redirects).

## Project structure

```
src/
├── api/            # Typed API client (fetch wrapper + endpoints)
├── components/
│   ├── layout/     # Header, Footer, ...
│   └── ui/         # shadcn components (added as needed with `npx shadcn add`)
├── contexts/       # ThemeContext (dark/light mode)
├── hooks/
├── lib/            # cn() and other utilities
├── pages/          # Route-level components
├── types/          # API response types (mirrors OpenAPI schema)
├── App.tsx         # Router + providers
├── main.tsx        # React entry point
└── index.css       # Tailwind v4 + Andare design tokens
```

## Design tokens

Andare brand is captured as CSS custom properties in
[`src/index.css`](./src/index.css):

- **Primary** `oklch(0.47 0.14 268)` ≈ `#3950a3` (Andare royal blue)
- **Accent** `oklch(0.65 0.12 235)` ≈ `#4991ce` (secondary blue)
- **WhatsApp** `oklch(0.72 0.16 152)` ≈ `#25d366`
- **Display font** Poppins · **Body font** Inter

Dark mode toggled by adding `.dark` to `<html>` — wired through
`ThemeProvider` in [`src/contexts/ThemeContext.tsx`](./src/contexts/ThemeContext.tsx).

## Roadmap

- [x] v0.1.0 — Scaffold + Amplify build config
- [x] v0.2.0 — Shell & identity: mega-menu navbar, editorial hero, floating WhatsApp, footer
- [ ] v0.3.0 — Catalog & filters: `/mujer /hombre /nino /uso` pages + FilterPanel
- [ ] v0.4.0 — Search: command-palette overlay + `/buscar` page (semantic)
- [ ] v0.5.0 — Product detail: gallery + WhatsApp deep-link with product context
