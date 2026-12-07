# BACKEND_HANDOFF.md: everything mocked

| Mocked feature | Where | What a real version needs |
|---|---|---|
| Appointment request submit | `src/pages/Book.tsx` (step 3 submit) | `POST /api/appointment-requests`. Body: `specialtyId` (general, pediatrics, dermatology, cardiology, unsure), `day` (Any day, Mon..Sat), `period` (Morning, Afternoon, Evening), `name` (2-80), `phone` (7-15 digits), `note` (0-200, optional). Response: id + status "received". Only then show "request received". |
| Validation | `src/lib/booking.ts` | Repeat the same rules on the server; never trust the browser. Rate limit and spam protection (CAPTCHA or honeypot). |
| Doctors and specialties | `src/content/data.ts` | `GET /api/specialties`, `GET /api/doctors`. Fields as in the zod schemas. Real availability if ever shown. |
| FAQ | `src/content/data.ts` | Static content or CMS. |
| Contact values (WhatsApp, email, hours) | `src/config/contact.ts` | Static config or CMS. WhatsApp Business API only if automatic replies are wanted (needs provider account and keys, server-side). |
| Notifications to the clinic | none | Email/WhatsApp Business/SMS to staff when a request arrives. Needs provider accounts and API keys, stored server-side only. |

## Rules and permissions
- Health context: collect the minimum, no diagnosis fields, no medical history. The note field says so; enforce length and strip HTML server-side.
- Store requests encrypted at rest, restrict staff access, define retention and deletion. Check local health-privacy law before launch.
- Staff-only dashboard would need authentication and roles (reception, doctor, admin). Not designed here.
- Never claim "confirmed" until a human confirms.
