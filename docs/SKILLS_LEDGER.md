# SKILLS_LEDGER.md

| Phase | Name | Type | Used / skipped | Evidence | What it changed |
|---|---|---|---|---|---|
| 0 | bash environment check | tool | used | node v22.23.5, python 3.12.3, no browser binary found | Screenshots and performance numbers marked "not verified" unless a browser turns up |
| 0 | oil-ui, oil-motion-effect | skill | skipped so far | listed in skill folder, SKILL.md not yet opened | Will be opened at Phase 3 (oil-ui) and Phase 7 (oil-motion-effect) |
| 1 | web_search | tool | used | 2 searches (Zocdoc, Doctolib); sources listed in UX_RESEARCH.md | Benchmarks, form-length and step-count decisions |
| 1 | UI/UX Pro Max, Impeccable, Playwright | skill | skipped | not opened this phase | none |
| 1 | Taste Skill, searchfit-seo, 21st.dev, Motion Primitives, React Bits, Security review, Vitest, oil-tone | n/a | not available | not in the skills list | none |
| 2 | oil-ui (page-type and persuasion skeleton rules) | skill | used | read SKILL.md, task-explore, style-explorer, design-direction, direction-persuasion; docs/INFORMATION_ARCHITECTURE.md | Chose first-screen skeletons before copy |
| 3 | oil-ui build_explorer.py | skill script | used | explore/style-explorer.html (4 candidates, manifest.json) | Side-by-side comparison page |
| 3 | headless Chromium via npm (playwright-core + @sparticuz/chromium) in sandbox | tool | used | explore/shots/*.png, 8 screenshots, no horizontal overflow at 390px | Real desktop and phone screenshots instead of "not verified" |
| 3 | contrast script (WCAG formula, Python) | tool | used | ratios in DIRECTIONS.md | Fixed one low-contrast state |
| 3 | UI/UX Pro Max, Impeccable, make-interfaces-feel-better, design, brand | skill | skipped | not opened this phase | none |
| 3 | oil-ui image helper / credits, update check | n/a | skipped on purpose | SPEC: no paid or credit features, no update checks | none |
| 4 | design-system (three-layer tokens idea) | skill | skipped | SKILL.md not opened; tokens designed directly in tokens/build-tokens.mjs | none |
| 4 | contrast script (WCAG) over 32 combos | tool | used | tokens/contrast-report.json: 352 checks, 0 failures after fix | Tuned muted text against both bg and surface |
| 4 | headless Chromium + Vite preview | tool | used | docs/design-system-shots/*.png; no console errors; no sideways scroll at 390px | Found and fixed pill-radius leak, short-hex NaN, stale-token timing |
| 4 | shadcn/ui, Watermelon, Kokonut | n/a | skipped | components hand-written on tokens for now | none |
| 5 | headless Chromium + Vite preview (smoke test) | tool | used | 20 checks pass: 5 routes x 2 viewports (390px, 1280px) without sideways scroll, booking flow with error summaries, honest result screen, disabled contact buttons, no console errors | Found and fixed: a `?specialty=` link did not restart the form while already on /book |
| 5 | shadcn/ui, Watermelon, Kokonut | n/a | skipped | components still hand-written on tokens | none |
