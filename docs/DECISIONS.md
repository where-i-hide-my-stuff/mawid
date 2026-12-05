# DECISIONS.md

| # | Decision | Why | Easy to change? |
|---|---|---|---|
| 1 | Working name: **Mawid** (demo name; the word is Arabic for "appointment") | You asked me to choose | Yes, one config value |
| 2 | Country/city: none shown; "Demo City" placeholder | Not provided; avoids a false claim | Yes |
| 3 | Contact values (phone, WhatsApp, email): documented placeholders, buttons disabled with a demo notice | SPEC honesty rule | Yes, one config file |
| 4 | Content: labeled demo doctors and specialties, no reviews, ratings or credentials | SPEC | Yes |
| 5 | English only, LTR, logical utilities kept | You chose English | Arabic can be added later |
| 6 | 4 directions, one per mood; switcher = 4 moods x 4 base colors x light/dark | You chose all of them | Scope grows QA, see SPEC |
| 7 | Accessibility beyond AA: 18px+ text, 48px+ targets, call/WhatsApp on every screen | Patients are often unwell or older | Yes |
| 8 | Form fields: name, phone, preferred day/time, optional note | Minimum for a request; health data minimized | Yes |
| 9 | Phone-first | Assumed from patient context | Yes |
| 10 | Component libs: shadcn/ui default; Watermelon/Kokonut only if Tailwind-based and a real fit | You said "you choose" | Yes |
| 11 | Urgent-case notice on booking page (emergencies: contact local emergency services) | Safety for a medical context | Wording editable |
