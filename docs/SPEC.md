# SPEC.md: Medical appointment booking site (design-only prototype)

Status: DRAFT, waiting for approval. No code is written before approval.

## 1. Business
- Real business: a booking service for medical appointments (patients booking to see a doctor's office).
- Business name: NOT PROVIDED. Placeholder "Clinic Booking (demo name)".
- Country and city: NOT PROVIDED. Assumption: none shown on the site until you tell me.
- Visitors: mainly patients who are unwell and often stressed, mostly on phones (assumed phone-first).
- Today they book by phone call or WhatsApp, and also through the website.
- ONE main action: request an appointment.

## 2. Scope
- New design from scratch. English only, left-to-right.
- Pages: Home, Doctors / specialties, Book an appointment, Contact + FAQ (plus 404 and /design-system style page).
- Content: clearly labeled DEMO CONTENT (doctors, specialties, hours). No invented ratings, reviews, credentials, awards or patient stories.
- Sensitive: health context. The booking form collects only name, phone, preferred day/time and an optional short note. No diagnosis or medical-history fields, no payments, no IDs.

## 3. Honest-contact rules
- Phone, WhatsApp and email values live in ONE config file. A missing value stays a documented placeholder, its button is disabled with a demo notice, and no random number is substituted.
- The appointment form never says "sent" or "saved". It is a mock. Opening WhatsApp or a phone dialer is not a sent request. Mocked features are listed in BACKEND_HANDOFF.md.
- Not in scope: backend, database, accounts, real payments, real email, API keys.

## 4. Look and feel
- Design directions: 4, one per mood (fresh and clean, warm and cozy, elegant and calm, bold and modern). They must differ in type, shape, rhythm and motion, not only color.
- Base colors: white, warm cream, soft mint, soft sky. Light and dark also available (dark is never the default).
- Style switcher on the site: mood x base color x light/dark = 32 combinations. Contrast is measured by script on every combination.
- First screen is action-led: call, WhatsApp and request an appointment, with no slogan hero.

## 5. Motion
- Expressive: hero entrance, booking-step transitions, doctor cards, theme switch, a signature moment.
- Rules: text never moves while being read; 150 to 600 ms for UI feedback; transform and opacity only; no flashing over 3 per second; loops are pausable; reduced motion keeps the site complete.

## 6. Accessibility (my choice, beyond AA)
- WCAG 2.2 AA everywhere, plus: base text at least 18px, touch targets at least 48px, call and WhatsApp reachable from every screen, calm reduced-motion mode, keyboard-only use, visible focus, skip link, error summaries.

## 7. Tech
- React + TypeScript (strict), Vite, React Router, Tailwind, design tokens as CSS variables.
- Component libraries: my choice. Default is shadcn/ui, adding Watermelon or Kokonut pieces only if they fit and are Tailwind-based.
- Demo data in typed files, validated with zod. localStorage only inside try/catch. Prerendered pages.
- Logical spacing utilities so Arabic can be added later.

## 8. Environment limits (checked)
- Node 22.23 and Python 3.12 available. No browser binary found, so screenshots, frame captures and performance numbers are "not verified" unless a browser turns up.
- No update checks, no paid or credit-based features, no logins, no deploys.

## 9. Open items
- Business name, country and city, and the real contact values.
- Real logo, text and photos (otherwise demo content and self-made SVG).
