# Phase 7: motion (expressive, CSS only)

Library: none (plain CSS keyframes and transitions). GSAP not needed. Only `transform` and `opacity` animate. All durations come from the mood token `--dur` and curves from `--ease` (Pick Your Way has a springy overshoot, Quiet Hours is slower). Reduced motion: a global rule shrinks every animation and transition to ~0 ms, and the site stays complete (checked: `.rise` duration = 1e-05s).

| Where | What | Purpose | Duration | Reduced-motion fallback | How to see it |
|---|---|---|---|---|---|
| Home hero and "How it works" | `rise`: fade and move up 14px, staggered 80 ms | Arrive calmly, first screen reads in order | 520 ms | Appears instantly | Open `#/` or reload |
| Booking steps | Whole step card re-enters (`rise`, 320 ms) | Shows progress between steps | 320 ms | Instant | `#/book`, press Next |
| Result screen | Check mark `pop` (scale 0.4 to 1.12 to 1) | Quiet reward without claiming "sent" | 480 ms | Instant | Finish the booking demo |
| Chips and buttons | Press squash (`scale(.96/.97)`) | Instant press feedback | `--dur` (180 to 420 ms) | Instant | Press any chip |
| Doctor cards | Hover lift (translateY -3px) | Affordance | `--dur` | Instant | Hover a card on Doctors |
| Loading spinner (style page only) | Rotating ring | Loading state | 900 ms loop, short-lived | Stops | `#/design-system` |
| Theme switch | No animation (removed: colour transitions are not transform/opacity) | Avoids a slow flicker for stressed readers | n/a | n/a | Style panel |

Rules kept: text never moves while being read (entrance only), nothing flashes, no infinite decorative loops.
Not done: scroll-driven storytelling, a bespoke signature sequence, frame-by-frame screenshots of transitions (not verified).
