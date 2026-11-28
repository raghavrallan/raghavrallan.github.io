# Raghav Rallan — Creative Engineering

Portfolio for a DevOps, cloud, and LLM infrastructure engineer. The page is one long document: light by default, with an Obsidian theme.

Live at [raghavrallan.github.io](https://raghavrallan.github.io).

## Stack

Next.js 16 App Router, React 19, TypeScript, Tailwind CSS 4, pnpm.

Content lives in `lib/content.ts`. The contact form opens a mail draft to raghavrallan80@gmail.com. GitHub Pages serves the static export, so there is no server action.

## Local

```bash
pnpm install
pnpm dev
pnpm lint
pnpm typecheck
```

Static export, the same build GitHub Pages publishes:

```powershell
$env:NEXT_OUTPUT="export"; pnpm build
```

The HTML lands in `out/`.
