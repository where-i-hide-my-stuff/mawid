# Phase 2: Information architecture (Mawid)

## Sitemap (English, LTR, phone-first)
- `/` Home: first screen leads to the appointment request, with Call and WhatsApp always in reach.
- `/doctors` Doctors and specialties (demo content): filter by specialty, doctor cards with specialty, languages, demo availability notes.
- `/book` Request an appointment: 3 short steps (what you need, when suits you, how we reach you), honest confirmation screen.
- `/contact` Contact + FAQ: call, WhatsApp, email (config values), demo hours, FAQ accordion, urgent-case notice.
- `/design-system` style page (all tokens, components, 4 moods x 4 bases x light/dark).
- `*` 404 with the three ways in.

## Navigation
- Top bar: logo, Doctors, Contact, Call, WhatsApp. Mobile: sticky bottom bar with Call, WhatsApp, Request.
- Style switcher: a labeled control (mood, base color, light/dark), reachable by keyboard, never covering the booking action.

## Page templates and sections
| Page | Sections (in order) |
|---|---|
| Home | Action-led first screen (direction-specific), specialties row, "How it works" in 3 steps, doctors preview, FAQ teaser, contact strip |
| Doctors | Filter row, results grid, empty state, "Not sure which specialty?" help card |
| Book | Step 1 specialty (with "Not sure"), step 2 day and time preference, step 3 name and phone and optional note, review, honest result screen |
| Contact + FAQ | Call and WhatsApp blocks, hours, email, FAQ, urgent-case notice |

## Content schema (typed, zod-validated demo data)
- `Doctor`: id, displayName (demo), specialtyId, languages[], bio (demo), availabilityNote (demo text, not live).
- `Specialty`: id, name, shortDescription.
- `Faq`: id, question, answer.
- `ContactConfig`: phoneNumber?, whatsappNumber?, email?, hoursText (all single-source; missing = disabled button with demo notice).
- `BookingRequest` (mock only): specialtyId, preferredDay, preferredTime, name, phone, note?.

## First-screen skeleton
Chosen before copy, per direction (see DIRECTIONS.md): A interface-is-the-screen, B full-bleed text, C full-width stacked, D grid collage.

## Demo content plan
Six placeholder doctors across four specialties, labeled DEMO everywhere. No ratings, reviews, credentials, awards or patient stories.
