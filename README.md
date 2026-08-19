# Raghav Rallan — Engineering Systems Portfolio

A production-grade portfolio for a **DevOps Engineer / SRE / Cloud & Platform Engineer / Full Stack Systems Engineer**, built to read like an observability console rather than a résumé page.

Every claim on the site is traceable to real delivered work. No invented metrics.

## Stack

| Layer | Choice |
| --- | --- |
| Framework | Next.js 16 (App Router, React 19, Turbopack) |
| Language | TypeScript (strict) |
| Styling | Tailwind CSS v4 with a custom `@theme` token set |
| Motion | CSS-driven, `motion` installed for future use, all animation respects `prefers-reduced-motion` |
| Data | Local typed content modules — no database, no API keys, fully static |

The whole site prerenders to static HTML. There is no runtime backend, so it deploys anywhere.

## Architecture

```
src/
├─ app/
│  ├─ layout.tsx          Fonts, metadata, JSON-LD Person schema, skip link
│  ├─ page.tsx            Section composition — the only routing that exists
│  └─ globals.css         Design tokens, keyframes, structural primitives
├─ components/
│  ├─ layout/             SiteHeader (status strip + nav), SiteFooter
│  ├─ sections/           One component per page section
│  ├─ system/             Domain visualisations: RequestFlow, CaseStudyDialog, SystemConsole
│  └─ ui/                 Section shell, Reveal, chips, status dots
├─ content/               Typed content layer — the single source of truth
│  ├─ profile.ts          Identity, signals, navigation
│  ├─ systems.ts          Projects as production systems, with full case studies
│  ├─ experience.ts       Roles framed as service ownership
│  ├─ skills.ts           Stack as system components, linked to systems
│  ├─ architecture.ts     Reference architecture, L0–L8
│  ├─ capabilities.ts     Capabilities, principles, value propositions
│  └─ types.ts            Shared content types
└─ lib/                   Hooks (in-view, cycle, scroll lock) and pure helpers
```

**Content is fully decoupled from presentation.** To update the site, edit `src/content/*` — no component changes required.

## Design system

Tokens live in `src/app/globals.css` under `@theme`, so every colour is a Tailwind utility (`bg-panel`, `text-muted`, `border-line`).

- **Surfaces** — `ink` → `surface` → `panel` → `elevated`, four steps of depth
- **Lines** — `line`, `line-strong` for hairline structure
- **Text** — `fg`, `muted`, `dim`
- **Signals** — `ok`, `info`, `warn`, `crit`, `violet`, borrowed from observability semantics rather than chosen decoratively

Motion primitives (`rr-dot`, `rr-flow-line`, `rr-reveal`, `rr-scan`, `rr-caret`) are CSS classes, all disabled under `prefers-reduced-motion: reduce`.

## Notable components

- **`RequestFlow`** — animated request trace through eight hops, with a span waterfall and p95 latency sparkline. Sparkline values are seeded, not random, so server and client render identically.
- **`TopologyExplorer`** — interactive L0–L8 reference architecture. Each layer answers scaling, failure handling, monitoring and security.
- **`CaseStudyDialog`** — postmortem-format case study: problem, ownership, architecture, reliability design, SLOs, pipeline, challenges, outcome.
- **`SystemConsole`** — a real, deterministic query surface over the site's own content. Try `whoami`, `systems`, `system k8s-platform`, `arch L6`, `skills reliability`, `slo`. No API key, no LLM call, no fabricated answers.

## Running locally

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm run start    # serve the production build
npm run lint     # eslint
npm run typecheck # next typegen + tsc --noEmit
```

`typecheck` runs `next typegen` first because Next generates route and layout prop
types into `.next/types`, which is gitignored — a bare `tsc --noEmit` on a fresh
clone fails on the generated `LayoutProps` type.

## CI/CD

Two workflows in `.github/workflows/`:

| Workflow | Trigger | What it does |
| --- | --- | --- |
| `ci.yml` | every push to `main` and every pull request | `npm ci`, ESLint, `tsc --noEmit`, then builds **both** output modes — server and static export — so neither deploy target can silently break |
| `deploy-pages.yml` | push to `main`, or manual dispatch | Builds the static export and publishes it to GitHub Pages via `actions/deploy-pages` |

Deploys are queued rather than cancelled (`cancel-in-progress: false`) so a rapid second push never interrupts a publish in flight. CI runs use the opposite policy.

## Deployment

The site prerenders to static HTML with no runtime backend, so all three targets work from the same codebase. `next.config.ts` switches on `NEXT_OUTPUT`:

```ts
const isStaticExport = process.env.NEXT_OUTPUT === "export";
```

### GitHub Pages (active)

Live at **https://raghavrallan.github.io**. Push to `main` and `deploy-pages.yml` does the rest — the Pages source is set to GitHub Actions, so there is no `gh-pages` branch to maintain.

Build the export locally:

```powershell
$env:NEXT_OUTPUT="export"; npm run build   # PowerShell
```

```bash
NEXT_OUTPUT=export npm run build            # bash
```

Output lands in `out/`.

### Vercel

Import the repository at [vercel.com/new](https://vercel.com/new) — it auto-detects Next.js and needs no configuration. `vercel.json` pins the framework and adds security headers. Leave `NEXT_OUTPUT` unset so Vercel builds the server output and you get per-PR preview deployments.

Set `NEXT_PUBLIC_SITE_URL` to the production domain in project settings.

### Render

`render.yaml` is included as a Blueprint. Next.js reads `PORT` and binds `0.0.0.0`, which satisfies Render's port-binding requirement. Set `NEXT_PUBLIC_SITE_URL` to the public URL so canonical and Open Graph metadata resolve correctly.

## Before going live

- [ ] Replace the placeholder `github` and `linkedin` URLs in `src/content/profile.ts`
- [ ] Regenerate `public/raghav-rallan-resume.pdf` — the current copy still reads "3+ years" and dates the Turing engagement to Jan 2026; the site says four years and May 2026
- [ ] Add an Open Graph image at `public/og.png` and reference it in `app/layout.tsx`
- [ ] Add case studies for `operon` and `ado-ai-testops` once those repositories are reachable
