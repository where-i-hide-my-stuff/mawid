# Phase 3: Four directions (one per mood)

Tone scales for all four: calm-to-lively energy suited to stressed patients, high polish, medium density, light-to-medium weight, serious-but-kind. Common default for the category: white and blue medical look. Zocdoc-style cards and sticky doctor lists are the benchmark pattern; each direction breaks away differently.

| | A Clear Sky (fresh and clean) | B Say It Plainly (warm and cozy) | C Quiet Hours (elegant and calm) | D Pick Your Way (bold and modern) |
|---|---|---|---|---|
| North star | Booking as easy as one tap | Talk like a neighbor | Time is the calm part | Meet people the way they prefer |
| First-screen skeleton | Interface is the screen | Full-bleed text | Full-width stacked | Grid collage |
| Core interaction | 3-step card, chips | Finish a sentence | Pick day then time on a track | Choose a channel tile |
| Type | Rounded humanist sans | Large serif plus friendly sans | Light display serif plus sans | Heavy grotesk plus sans |
| Color family | Sky blue | Cream, terracotta, olive | Mint, deep forest | White, ink, lemon, vermilion |
| Memory moment | Step dots fill in | Blanks become choices | Soft arc follows the time | Tiles press with a squash |
| Gives up | Hero imagery | Dense forms | Visible doctor list on first screen | Quiet tone |

Role of colors: A bg #F2F8FD, ink #0D2B40, action #1260B0. B bg #FBF3E6, ink #34311F, action #B94A28, support olive #5C6B3A. C bg #EAF4EE, ink #0F3A30, action #0B5B49. D bg #FFFFFF, ink #0B0B0F, tiles lemon #FFD60A and vermilion #FF4B2B.

## Measured contrast (WCAG ratios computed by script)
A: ink/bg 13.66, white on action 6.31, muted/bg 5.77. B: ink/bg 11.88, white on action 5.16, action on bg 4.68 (large text only), note/bg 6.62. C: ink/bg 11.19, white on action 8.06, muted/bg 5.80, action/bg 7.16. D: white/ink 19.64, ink/lemon 13.91, ink/vermilion 5.89.
Struck-through "taken" time in C was darkened after the first measure (3.15) to #4A6B5E; re-measure pending in Phase 4 since status also uses text and line-through.

## Difference test
- Skeleton, type, color, main visual: all four differ on every one (limit was at most one shared). Passed.
- Greyscale and squint test on the sheet: centered card (A), left text block (B), headline over bottom strip (C), mosaic (D). Different mass distributions. Passed.
- At least one breaks category habits: B (sentence form), C (time track), D (channel tiles). Passed.
- Each is workable on a phone (checked at 390px, no sideways scroll).

## Verification
Real screenshots (headless Chromium, desktop 1280x900 and phone 390x844) are in explore/shots. Preview fonts are system fallbacks; final fonts are self-hosted open-license faces and will change exact rendering.
