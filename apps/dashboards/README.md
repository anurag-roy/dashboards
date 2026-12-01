# Dashboards Hub Guide

Dashboards Hub is the template storefront preview for the four demo dashboards in this monorepo. It runs on port `3000` and serves the future `dashboards.anuragroy.dev` surface.

Use this README as the first context file before editing the hub page.

## Purpose

- Collection landing page that introduces Orbit, Audit, Pulse, and Nova as four distinct dashboard products.
- Main workflow: scan the product collection, understand each dashboard's focus, then open a relevant demo.
- Stack: `Next.js 16`, `React 19`, `Tailwind v4`, `@workspace/ui`, and app-local SVG logos.
- Showcase copy lives in `app/showcase/products.ts`. Site metadata and destination links live in `app/siteConfig.ts`.

## Start Here

- Root providers and app theme: `app/layout.tsx`, `app/theme.css`
- Launch page composition: `app/page.tsx`
- Domain/link metadata: `app/siteConfig.ts`
- Product scenes live in `app/showcase/product-scenes.tsx` and `app/showcase/scenes.css`.
- Local logo copies: `public/logos`

## Route Map

- `/` - `app/page.tsx`

## Page Composition

### `/`

File: `app/page.tsx`

- Server component with no client-side state.
- Header links back to the hub root and into the product collection.
- The hero introduces the four dashboard templates. The catalog shows the price, included screens, and a live demo link for each.
- Dashboard cards link to:
  - `https://orbit.anuragroy.dev`
  - `https://audit.anuragroy.dev`
  - `https://pulse.anuragroy.dev`
  - `https://nova.anuragroy.dev`
- Orbit, Audit, Pulse, and Nova have Stageshow previews of their usage, reporting, support, and gateway screens.
- The section below the catalog animates responsive layouts, theme tokens, the technology stack, and keyboard interactions.

## Styling And Behavior Notes

- Follow root `AGENTS.md` before changing UI.
- Use shared `@workspace/ui` primitives and semantic tokens.
- The hub uses shared UI tokens for controls and defines its own page palette in `app/theme.css`. Each Stageshow scene uses sample data and its product’s accent.
- The Stageshow kit subset lives in `app/showcase/stageshow`. The four feature scenes loop in view, have stop and replay controls, and show still previews with reduced motion.
- See `app/showcase/REHEARSAL.md` for the capture and verification notes.
- Keep rendered copy focused on the products and their workflows. Save framework, hosting, and port details for docs.
- The app is intentionally separate from the four dashboard workspaces so deployment can target `dashboards.anuragroy.dev` independently.

## Dev Commands

Run inside `apps/dashboards`:

```bash
bun run dev
bun run typecheck
bun run lint
bun run format
bun run build
bun run start
```

Ports:

- `bun run dev` - `3000`
- `bun run start` - `3000`

## Agent Checklist

- For link or domain changes, start with `app/siteConfig.ts`.
- For visual/card changes, inspect `app/page.tsx` and shared components in `packages/ui/src/components`.
- After behavior or style changes, run the hub's format, lint, typecheck, and build gates.
