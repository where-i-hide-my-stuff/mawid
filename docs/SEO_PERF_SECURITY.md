# Phase 9: SEO, performance, security

**SEO.** `noindex,nofollow` is set on purpose: this is a demo with a placeholder name and no real information, and hash routes are not indexable. Description and Open Graph title/description are in `index.html`. Each route sets its own `<title>`. No structured data, because we have no real business facts and must not invent ratings or reviews. Before launch: real name and address, real routes (BrowserRouter + prerender or a static framework), `sitemap.xml`, `robots.txt`, canonical URLs, an Open Graph image, LocalBusiness/MedicalClinic structured data with real facts only. Site-audit plugins need a live URL: after launch.

**Performance (measured, headless Chromium, 390px phone, 4x CPU slowdown, 1.6 Mbit/s, 150 ms latency, local server):**
| Route | LCP | CLS | Click to next paint |
|---|---|---|---|
| Home | 1.47 s | 0 | 21 ms |
| Book | 0.89 s | 0 | 26 ms |
| Doctors | 0.99 s | 0 | 12 ms |
Budget (LCP 2.5 s, CLS 0.1, 200 ms): met. Build output: JS ~75 kB gzip, CSS ~6 kB gzip, no images, no web fonts. Caveats: local server, no CDN; GitHub Pages numbers will differ; not a full Lighthouse run.

**Security (front-end pass).** No `dangerouslySetInnerHTML`/`innerHTML`/`eval`; user text is rendered by React (escaped). No third-party scripts, fonts or trackers. No secrets in the repo; the GitHub token was only used for pushing and is not stored anywhere. The only outbound link is the WhatsApp link, built from config with `noopener noreferrer`. `localStorage` holds only the chosen theme, inside try/catch. Dependencies: react, react-dom, react-router-dom, zod (runtime); vite, tailwind, typescript, vitest (dev). Run `npm audit` before launch. Add real security headers on the production host.
