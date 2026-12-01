# Showcase rehearsal

## Reference scenes

- The catalog follows `static-card` for window crops. Orbit’s usage chart follows `chart-scrub` for the chart framing. Orbit, Audit, Pulse, and Nova share the same picture size in the catalog. Their screens use sample data.
- `device-pair` informed the responsive scene. The desktop frame starts with Audit’s transaction table, contracts toward the center, and recedes as the phone takes its place. The same merchants, amounts, and statuses appear as phone cards.
- `choreography` informed the theme scene. A report card keeps its shape as its button, meter, badge, and active tab change color across Orbit, Audit, Pulse, and Nova.
- `story` informed the technology stack diagram. SVG traces carry a pulse from the Next.js shell to the interface and data tools, then the connections settle.
- `table-edit` informed the keyboard interaction. Tab reveals the filter focus ring, Enter toggles the approved-only filter, and the rows and count follow.

The runtime uses a subset of Stageshow 1.1.1 under the MIT license. The local copy is adapted to the workspace’s formatting, TypeScript, and lint settings.

## Playback

All four feature scenes loop in view. The phone recedes as the transaction table widens, the themes cycle back to Orbit, the stack pulses return to the start, and a second Enter clears the filter. Stop shows the scene’s still preview. Replay starts from the first frame. Reduced motion presents the phone cards, Nova palette, connected stack, and active filter as stills.

## Verification

The rehearsal compares the 1440px light layout with the 390px dark layout. The phone uses a separate compact design. The production browser check covers pricing, live-demo destinations, keyboard replay, reduced motion, and layouts from 320px to 1440px.

Stageshow reported `rehearsal passed` for both scenes at both widths and for the settled states. Frame review led to a centered phone handoff, full visibility for the third transaction card, and even gutters around the compact theme card. The recording adapter waits for Next.js hydration and reads the host color mode.

The browser captures had sampling gaps. Mobile checks used Chromium emulation.

Loop verification observed two cycles of both scenes in Chromium, including the desktop and Orbit return beats. The browser check also covered keyboard stop and replay, offscreen behavior, and reduced-motion stills at 320px, 390px, and 1440px. Both return captures passed the rehearsal gate with sampling gaps.

The stack and interaction scenes passed the rehearsal gate at the desktop and compact widths. The filter received a separate beat-by-beat capture after the row exit was retimed. Browser checks confirmed both new loops and their controls, the mirrored desktop grid, and the single-column layout at 320px and 390px. The new frame captures also had sampling gaps.
