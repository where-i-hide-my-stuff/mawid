# BACKEND_HANDOFF.md

Everything below is mocked in this prototype and needs a real implementation before launch.

| Area | Now | Needed |
|---|---|---|
| Booking request | `Book.tsx` validates with zod (`src/data/schema.ts`), then shows an honest "received by this demo" screen. Nothing is sent or stored. | An endpoint that accepts `BookingRequest`, stores it and notifies the clinic. Reuse the zod schema on the server. |
| Contact values | `src/config/contact.ts`, all unset. Buttons render disabled with a demo note. | Real phone, WhatsApp and email. One file, nothing else to edit. |
| Doctors, specialties, FAQ | Typed demo data in `src/data/demo.ts`, validated with zod at load. | A data source (CMS or API) returning the same shapes. |
| Hours | Placeholder text in the contact config. | Real opening hours. |
| Availability | Demo note on each doctor card. | Live availability, if the clinic wants it. |
| Fonts | System fallbacks. | Self-hosted open-license fonts. |
| Privacy | The form asks only for name, phone, day, time and a short optional note. | Privacy notice and retention rules for those fields. |
