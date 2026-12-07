# Mawid (design prototype)

A phone-first, English-only prototype for a medical appointment request site. **Demo content only.** The form never sends or saves anything. Built with React, TypeScript (strict), Vite, React Router (hash routes), Tailwind v4 and zod.

## Run it
```
npm install
npm run dev        # local preview
npm test           # unit tests (validation, contrast helper)
npm run tokens     # regenerate theme tokens + contrast report (32 themes)
npm run build      # production build in dist/
```
Live preview (GitHub Pages, branch `gh-pages`): https://where-i-hide-my-stuff.github.io/mawid/ (turn on in Settings > Pages: Deploy from a branch > gh-pages / root).

## Pages
Home `#/`, Doctors `#/doctors`, Book `#/book`, Contact + FAQ `#/contact`, style guide `#/design-system`, 404 for anything else.

## Where things are
`src/config/contact.ts` (phone, WhatsApp, email, hours), `src/content/copy.ts` (all text), `src/content/data.ts` (demo doctors, specialties, FAQ), `tokens/build-tokens.mjs` (colors, moods, bases, dark mode), `src/styles/index.css` (components + motion), `docs/` (research, decisions, review, handoff).

## Licence
No licence file is included. You decide: MIT is simple and permissive; "all rights reserved" keeps it private to the business. Add a `LICENSE` file once chosen.

See `docs/GUIDE.md` (plain-words how-to), `docs/BACKEND_HANDOFF.md`, `docs/LAUNCH_CHECKLIST.md`.
