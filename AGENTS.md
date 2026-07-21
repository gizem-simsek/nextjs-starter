# Agent notes — Next.js Starter

Read this file before changing the repo. Humans use [`README.md`](README.md) for quick start; **this file is the source of truth for how and why the shell is built.**

## What this is

An opinionated **Next.js app shell** (reusable starter foundation), not a finished product.

- Typed App Router + `src/`
- Tailwind CSS v4 + shadcn/ui (Radix) + custom OKLCH theme
- Demo vertical: contact form (RHF + Zod + Server Action)
- Layered tests: Jest/RTL/jest-axe + Playwright/@axe-core/playwright
- Security headers + SEO plumbing (`metadataBase`, robots, sitemap)

No auth. No database. No ORM. Add those only when the user explicitly asks.

## Stack (pinned intent)

| Layer             | Choice                                                    | Why                                                                           |
| ----------------- | --------------------------------------------------------- | ----------------------------------------------------------------------------- |
| Framework         | Next.js 16 App Router, React 19, Turbopack dev            | Current defaults; RSC-first                                                   |
| Styling           | Tailwind v4 (CSS-first `@theme`), no `tailwind.config.js` | Tokens live in `src/app/globals.css`                                          |
| UI                | shadcn v4 + `radix-ui` package, style `radix-nova`        | Copy-in components, not a black-box kit                                       |
| Theme             | `next-themes` class strategy                              | SSR-safe dark/light/system                                                    |
| Forms             | React Hook Form + Zod 4 + Server Actions                  | Client UX + server trust boundary                                             |
| Validation bridge | `@hookform/resolvers/standard-schema`                     | Zod 4 implements Standard Schema; avoids `zodResolver` Zod 3/4 type conflicts |
| Unit tests        | Jest via `next/jest` + RTL + jest-axe                     | Component/schema isolation                                                    |
| E2E / a11y        | Playwright + `@axe-core/playwright`                       | Full-page WCAG A/AA (contrast, landmarks)                                     |
| Package manager   | **pnpm**                                                  | Lockfile + workspace already set up                                           |

## Architecture rules (do)

1. **RSC-first** — minimize `'use client'`, `useEffect`, and local state. Client only on providers and interactive leaves.
2. **Directories** — lowercase-dashes (`components/auth-wizard`).
3. **Component-per-folder** — `components/ui/button/button.tsx`. Colocate tests: `button.test.tsx`.
4. **No barrel files** — never add `index.ts` / `index.tsx` to re-export. Import the file:
   ```ts
   import { Button } from "@/components/ui/button/button";
   ```
5. **Cards** — only when wrapping user interaction. Prefer open layout otherwise.
6. **Where new code goes**
   | Need                                              | Put it in                                                    |
   | ------------------------------------------------- | ------------------------------------------------------------ |
   | Zod schema                                        | `src/lib/validations/`                                       |
   | Client UI state                                   | `src/stores/` (Zustand) — create when needed                 |
   | Client remote reads                               | TanStack Query + `src/app/api/` Route Handlers — when needed |
   | Site name, description, URL / SEO helpers         | `src/lib/site.ts`                                            |
   | Shared `cn()` etc.                                | `src/lib/utils.ts`                                           |
   | Type helpers (`Brand`, `Prettify`, `assertNever`) | `src/lib/types.ts`                                           |

## Key decisions (why)

### TypeScript hardening

- `strict` + `noUncheckedIndexedAccess` in `tsconfig.json` — treat `arr[i]` / `record[key]` as possibly `undefined`.
- Shared helpers in `src/lib/types.ts`: `Brand`, `Prettify`, `assertNever`, `brandAs` (no barrel).
- Zod schemas own runtime + types (`z.input` for forms, `z.output` / brands for trusted data). Example: branded `Email` on `contactSchema`.
- Discriminated unions + type guards for action results (`ContactResult`, `isContactSuccess` / `isContactFailure`); close branches with `assertNever`.
- Prefer `satisfies` on configs (`next.config.ts`, layout `metadata` / `viewport`) so literals stay narrow while checking the target type.
- Site identity + routes: `SITE_NAME`, `SITE_DESCRIPTION`, `SITE_PATHS` + `SitePath` / `AbsolutePath` in `src/lib/site.ts`.

### Forms: RHF, not bare `useActionState`

Uncontrolled inputs + Server Action re-renders **wiped field values** on validation errors. Fix: controlled RHF form with the shared Zod schema; Server Action still **re-validates** (never trust the client).

Pattern to copy (`src/components/contact/contact-form/` + `src/app/contact/actions.ts`):

1. Schema in `src/lib/validations/*`
2. Client: `useForm` + `standardSchemaResolver(schema)` + shadcn `Form*` wrappers
3. Submit: call Server Action with typed object (not FormData)
4. On server error: `form.setError` for field messages; toast for global
5. On success: toast + `form.reset`

Use **`standardSchemaResolver`**, not `zodResolver`, while on Zod 4.

### shadcn: runtime dep + folder move

- `shadcn` stays in **dependencies** — `globals.css` `@import "shadcn/tailwind.css"` needs it at build time.
- CLI often writes flat `src/components/ui/foo.tsx`. **Always** move to `src/components/ui/foo/foo.tsx` and fix imports. No barrels.

```bash
pnpm dlx shadcn@latest add dialog
# then relocate → components/ui/dialog/dialog.tsx
```

### Theme toggle: CSS icons, radio for selection

Sun/Moon on the trigger use `dark:hidden` / `hidden dark:block` (no `mounted` guard — avoids flash/layout shift). Menu uses `DropdownMenuRadioGroup` so Light/Dark/System shows the active value (`theme ?? "system"`).

### Security headers

`next.config.ts` sets CSP, HSTS, X-Frame-Options, nosniff, Referrer-Policy. CSP allows `'unsafe-inline'` scripts (Next bootstrap) and `'unsafe-eval'` **only in development**. Widen `img-src` / `connect-src` when adding CDNs or APIs. Prefer nonce-based CSP later if tightening.

### SEO

- `getSiteUrl()` in `src/lib/site.ts`: `NEXT_PUBLIC_SITE_URL` → `VERCEL_URL` → `http://localhost:3000`
- Layout uses `metadataBase`, Open Graph, Twitter cards
- `src/app/robots.ts`, `src/app/sitemap.ts`
- Set `NEXT_PUBLIC_SITE_URL` in production (see `.env.example`)
- OG image still optional — add `opengraph-image` when branding a deploy

### Accessibility

- Skip link in root layout; `viewport` without `maximumScale` lock (WCAG 1.4.4)
- Hero animations: `motion-reduce:animate-none`
- **Two test layers**
  - **jest-axe** — isolated components (`button`, `input`, dropdown open state)
  - **Playwright + axe** — full pages: `/`, dark `/`, `/contact`, contact with errors, 404 (`e2e/a11y.spec.ts`)
- Dropdown axe scans use `baseElement` and may disable the page-level `region` rule (portaled menus sit outside landmarks in jsdom)

### Testing layout

| Kind             | Command              | Location                                        |
| ---------------- | -------------------- | ----------------------------------------------- |
| Unit / component | `pnpm test`          | `*.test.tsx` next to source                     |
| Coverage         | `pnpm test:coverage` | Jest `collectCoverageFrom: src/**/*` (honest %) |
| E2E + page a11y  | `pnpm test:e2e`      | `e2e/*.spec.ts`                                 |

Jest **ignores** `e2e/` (Playwright owns `*.spec.ts` there). CI: format → lint → test → build → Playwright Chromium → e2e. Local Playwright reuses an existing `pnpm dev` server when present.

## Out of scope (unless user asks)

- Auth, sessions, cookies for identity
- ORM / real database
- Email provider for contact (demo logs to console only)
- Husky / local git hooks (CI is the gate)
- Storybook

## Agent do / don't

**Do**

- Match existing patterns (contact form, component folders, colocated tests)
- Prefer editing existing files over new abstractions
- Keep UI restrained (no card spam, no purple/cream AI-default looks — theme is stone + pine teal)
- After UI/form/a11y changes: run `pnpm test` and, for pages, `pnpm test:e2e`

**Don't**

- Create barrel `index` files
- Add auth/DB “just in case”
- Use `zodResolver` with Zod 4 (use `standardSchemaResolver`)
- Leave shadcn CLI output as flat `ui/*.tsx`
- Disable CSP / axe / lint to “make it pass” without fixing the root cause
- Commit secrets; use `.env.example` for new public env vars

## Commands

```bash
pnpm install
pnpm dev
pnpm lint
pnpm format
pnpm format:check
pnpm test
pnpm test:coverage
pnpm test:e2e
pnpm build
```

First-time e2e browsers: `pnpm exec playwright install chromium`

## Map

```
src/app/           # routes, layout, SEO, contact Server Action
src/components/
  ui/              # primitives (folder per component)
  layout/          # header, footer, theme-toggle
  contact/         # contact form demo
  providers/       # theme + Toaster
src/lib/           # utils, site URL, types, validations/
e2e/               # Playwright smoke + full-page axe
.github/workflows/ # CI
```
