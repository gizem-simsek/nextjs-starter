# Next.js Starter

An opinionated **Next.js** foundation with typed architecture, accessible components, production-ready defaults, and a focused Server Action example.

> **For AI agents / future sessions:** read [`AGENTS.md`](AGENTS.md) first — conventions, decisions, and gotchas live there. This README is the human quick start.

## Stack

- Next.js (App Router) + TypeScript + `src/`
- Tailwind CSS v4 + shadcn/ui (Radix) + `next-themes`
- Zod + Server Actions (contact demo)
- Jest + React Testing Library + jest-axe
- Playwright + axe-core (E2E + full-page accessibility)
- ESLint + Prettier

## Quick start

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

```bash
pnpm lint
pnpm format
pnpm test
pnpm test:coverage
pnpm test:e2e
pnpm build
```

Copy [`.env.example`](.env.example) to `.env.local`. Set `NEXT_PUBLIC_SITE_URL` to your production origin (used for `metadataBase`, Open Graph, `robots.ts`, and `sitemap.ts`). Falls back to localhost / Vercel URL when unset.

Site name and description live in [`src/lib/site.ts`](src/lib/site.ts) (`SITE_NAME`, `SITE_DESCRIPTION`) — change them there when forking.

## Deploy

Import the repository into [Vercel](https://vercel.com/new). The framework and `pnpm` settings are detected automatically.

Set `NEXT_PUBLIC_SITE_URL` in the Vercel project settings to the production origin (for example, `https://example.com`). This keeps canonical metadata, Open Graph URLs, `robots.txt`, and the sitemap aligned with your domain. Pull requests receive Vercel preview deployments when the Git integration is enabled.

## Folder map

```
src/
  app/                 # routes, layout, globals, error/loading/not-found, SEO
  components/
    ui/                # shadcn primitives (button, input, label, textarea, …)
    layout/            # header, footer, theme toggle
    contact/           # contact form demo
    providers/         # theme + toaster
  lib/
    validations/       # Zod schemas
    site.ts            # site name, description, canonical URL + typed paths
    types.ts           # Brand, Prettify, assertNever
    utils.ts           # cn()
```

## Add shadcn components

```bash
pnpm dlx shadcn@latest add dialog
```

Config lives in [`components.json`](components.json). Move generated files into a component folder (e.g. `components/ui/dialog/dialog.tsx`) — this shell does not use barrel `index` files.

Note: `shadcn` is a runtime dependency (not just a CLI). [`globals.css`](src/app/globals.css) imports `shadcn/tailwind.css` for the base Tailwind v4 theme layer, so don't move it to `devDependencies`.

## Theme

- Class strategy via `next-themes` (`ThemeProvider` + `ThemeToggle`)
- Tokens in [`src/app/globals.css`](src/app/globals.css) — cool stone neutrals + pine teal accent
- Fonts: Source Sans 3 (body) + Fraunces (display) through `next/font`

Prefer React Server Components. Keep `'use client'` on providers and interactive leaves only.

## License

[MIT](LICENSE)
