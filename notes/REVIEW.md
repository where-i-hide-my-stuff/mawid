# Phase 8: review and polish

**Honest limits:** no separate reviewer agent was available. I did a deliberate second pass with a different checklist (assistive-tech rules engine, keyboard script, worst-case data) instead. Self-score: **7.5 / 10**.

| Check | Result |
|---|---|
| axe-core (WCAG 2.0/2.1/2.2 A and AA rules) on 6 routes x 4 themes = 24 pages | 0 violations (`notes/axe-report.json`). axe can mark some contrast checks "incomplete" on animated or overlaid content; contrast was also measured separately (352 checks, 0 failures). |
| Keyboard-only booking flow | Pass: error summary receives focus, links jump to the field, steps move focus to the step heading, success screen reachable. Focus is not stolen on first load. |
| Skip link | Present, first focusable element. |
| 200% zoom (640px viewport) on every route | No sideways scroll. |
| Phone 390px, 360px | No sideways scroll. |
| Worst case: 80-char name, emoji, 190+ char note on 360px | No overflow (`notes/site-shots/worst-case-result.png`). |
| Reduced motion | Pass (animations collapse). |
| Doctors filter and empty state | Count announced in a status region; empty state has a way out. |
| Console errors | 0 across 4 themes. |
| Unit tests | 5 passing (validation, contrast helper). |
| Screen reader (NVDA/VoiceOver/TalkBack) | **Not verified** (no screen reader available). |
| Slow-network and offline behaviour | **Not verified** beyond the throttled load test. |
| Real devices | **Not verified**. |

## What a reviewer would still flag (weakest parts)
1. Moods differ in colour, type, shape and motion but share one layout; the bold grid and the sentence form from the direction pages are not built into the real Home.
2. Fonts are system fallbacks, so the personality of each mood is understated.
3. No dialog, drawer, toast, table, select or checkbox components yet (none were needed by the four pages).
4. Hash routes (`#/book`) are fine for a prototype but weak for search engines and sharing.
5. The mobile bar crowds small phones and has three equal-weight actions; it needs real-user testing.
