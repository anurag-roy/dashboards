# Showcase rehearsal

## Reference scenes

- The catalog follows `static-card` for window crops. Orbit’s usage chart follows `chart-scrub` for the chart framing. Orbit, Audit, Pulse, and Nova share the same picture size in the catalog. Their screens use sample data.
- `device-pair` informed the responsive scene. The desktop frame starts with Audit’s transaction table, contracts toward the center, and recedes as the phone takes its place. The same merchants, amounts, and statuses appear as phone cards.
- `choreography` informed the theme scene, and `chart-scrub` informed its chart framing. A report card compares 14 days of active workspaces against the previous period. The solid line, end marker, badge, button, and active tab change color across Orbit, Audit, Pulse, and Nova.
- The technology stack uses a six-tile logo grid. A soft highlight travels through the grid while the marks and labels stay in place.
- `table-edit` informed the keyboard interaction. Tab reveals the filter focus ring, Enter toggles the approved-only filter, and the rows and count follow.

The runtime uses a subset of Stageshow 1.1.1 under the MIT license. The local copy is adapted to the workspace’s formatting, TypeScript, and lint settings.

## Playback

All four feature scenes loop in view. The phone recedes as the transaction table widens, the themes cycle back to Orbit, the stack highlight returns to Next.js, and a second Enter clears the filter. Stop shows the scene’s still preview. Replay starts from the first frame. Reduced motion presents the phone cards, Nova palette, logo grid, and active filter as stills.

The stack serves local copies of the project artwork. Recharts uses the wordmark from its docs, and TanStack Table uses the mark from its site favicon.
[Next.js](https://vercel.com/geist/brands#next.js) · [shadcn/ui](https://github.com/shadcn-ui/ui/blob/main/apps/v4/components/icons.tsx) · [Base UI](https://base-ui.com/static/favicon.svg) · [Tailwind CSS](https://tailwindcss.com/brand) · [Recharts](https://github.com/recharts/recharts/blob/main/www/public/logo.svg) · [TanStack Table](https://tanstack.com/table/latest)

## Verification

The rehearsal compares the 1440px light layout with the 390px dark layout. The phone uses a separate compact design. The production browser check covers pricing, live-demo destinations, keyboard replay, reduced motion, and layouts from 320px to 1440px.

Stageshow reported `rehearsal passed` for both scenes at both widths and for the settled states. Frame review led to a centered phone handoff, full visibility for the third transaction card, and even gutters around the compact theme card. The recording adapter waits for Next.js hydration and reads the host color mode.

The browser captures had sampling gaps. Mobile checks used Chromium emulation.

Loop verification observed two cycles of both scenes in Chromium, including the desktop and Orbit return beats. The browser check also covered keyboard stop and replay, offscreen behavior, and reduced-motion stills at 320px, 390px, and 1440px. Both return captures passed the rehearsal gate with sampling gaps.

The stack and interaction scenes passed the rehearsal gate at the desktop and compact widths. The filter received a separate beat-by-beat capture after the row exit was retimed. Browser checks confirmed both new loops and their controls, the mirrored desktop grid, and the single-column layout at 320px and 390px. The new frame captures also had sampling gaps.

For the logo grid update, Chromium checks covered asset loading, theme switching, label fit at 320px, 390px, and 1440px, a full highlight loop, keyboard stop and replay, and the reduced-motion still. Frame review covered 1440px in light mode and 390px in dark mode. The film tool reported sampling gaps and flagged shared row styles outside the logo grid.

For the usage chart, Chromium checks covered both series, the complete palette loop, keyboard playback, the reduced-motion still, and fit at 320px, 390px, and 1440px. The film gate passed at 1440px in light mode and 390px in dark mode. The frame captures had sampling gaps. The recording adapter recognizes the bundled kit’s own CSS by its `stageshow` layer.
