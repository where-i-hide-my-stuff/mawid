# DESIGN.md (Mawid)

## Chosen direction
Base look: **A, Clear Sky** (fresh and clean). It is the default theme (`mood=sky`, `base=sky`, `mode=light`). The other moods stay switchable by design: B Say It Plainly (`warm`), C Quiet Hours (`calm`), D Pick Your Way (`bold`).

## North star
Booking as easy as one tap, calm enough for someone who feels unwell.

## Token system (three layers)
1. Primitive: hex values per mood, base and mode in `tokens/build-tokens.mjs`.
2. Semantic: `--bg --surface --ink --ink-muted --accent --on-accent --border --line --focus --danger --success`, plus `--radius --radius-field --radius-lg --font-body --font-display --ease --dur --density`.
3. Component: `.btn .field .chip .card .badge .notice .tabs details .empty` in `src/styles/index.css`, reading only semantic tokens.
Themes: `<html data-mood data-base data-mode>`: 4 moods x 4 bases x 2 modes = 32. Never edit `src/styles/tokens.css` by hand; run `npm run tokens`.

## Accessibility rules baked in
Text 18px+, targets 48px+, 3px focus ring, reduced-motion kill switch, status never by color alone (icon or text with color), muted text tuned to at least 4.8:1, field borders at least 3:1.
Measured: 352 contrast checks across all 32 combinations, 0 failures (`tokens/contrast-report.json`).

## Known gaps (this pass)
Dialog, drawer, toast, table, select, checkbox and nav components are not built yet. Fonts are system fallbacks; self-hosted open-license fonts are chosen at handoff.
