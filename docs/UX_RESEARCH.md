# Phase 1: UX research (Mawid, medical appointment booking)

Method note: sources below were found with web search and read as search excerpts. I did not open every page in full. Zocdoc is US-based and Doctolib is European, so they are principles to borrow, not copy targets.

## Category
Patient-facing medical appointment booking: a service site where an unwell, often anxious person finds the right doctor or specialty and requests a visit, alongside phone and WhatsApp.

## Benchmarks (principles, not pixels)
1. **Zocdoc** (zocdoc.com; Pratt IxD critiques; Zocdoc business blog)
   - Does: guided search by specialty, location and time slot; constraints keep each step small.
   - Borrow: fewer steps (their own guidance is that every extra screen is an exit point), one obvious next action, booking inside the same place as the doctor information.
   - Their data says patients compare many provider profiles before booking, so doctor pages must hold the facts people need (specialty, languages, availability) without a hunt.
   - Avoid: forcing an account before seeing anything (a critique point), small low-contrast appointment details on the confirmation page, and anything built on reviews or ratings (we have none and must not invent any).
2. **Doctolib** (Doctolib engineering/design posts; Maze case study)
   - Does: calm, form-heavy booking designed carefully; a published design system with UX-writing decision trees.
   - Borrow: careful form design (clear labels, one question per moment, plain error text), consistent copy rules.
   - Avoid: feature sprawl (records, portals). Out of scope here.
3. **Step-by-step booking case study** (Uxcel showcase, a designer portfolio piece, so secondary)
   - Borrow: separate services from doctors; handle booking for yourself, a family member, or as a guest.
   - Gap it names: uncertainty ("I don't know which specialty I need") and repeat behavior. We address both.

## Personas
1. **Rana, 34, parent of a feverish child.** Phone in one hand, up at night. Needs: a fast "request appointment" with minimal typing, reassurance that someone will confirm, a call button if it's urgent.
2. **Abu Karim, 67, long-term check-ups.** Prefers calling or WhatsApp, small text is a problem, unsure about forms. Needs: large type, big buttons, phone number always visible, no jargon.
3. **Nour, 28, busy professional.** Books at lunch, compares two or three doctors, wants a time that fits work. Needs: doctor facts at a glance, preferred day/time chips, a clear "what happens next".

## Journeys, including unhappy paths
Main path: Home -> choose specialty or doctor -> request appointment (3 short steps) -> honest confirmation screen explaining the clinic will contact them -> option to call or message WhatsApp.

| Unhappy path | Design response |
|---|---|
| Validation error | Error summary at top plus inline messages, focus moved to the summary, plain wording, nothing typed is lost |
| Slow or offline network | Visible loading state, retry, and the call/WhatsApp buttons still work |
| Long names or long text | Cards wrap, never clip; tested with worst-case strings in Phase 8 |
| Missing doctor photo | Designed SVG initials placeholder, never a broken image |
| Empty results (no doctor for filter) | Empty state suggests clearing filters, or calling |
| Tiny phones (320px) | Single column, targets 48px+, sticky call/WhatsApp bar |
| Huge screens | Max content width, calm whitespace, no stretched lines |
| Keyboard only | Logical order, visible focus, skip link, no hover-only controls |
| Missing contact value | Button disabled with a demo notice (per SPEC) |
| Urgent medical situation | Prominent notice: for emergencies call local emergency services, not this form (demo notice text, no claims about response times) |
| "I don't know which specialty" | A "Not sure? Tell us the problem" path that routes to a general request |

## The 5 decisions most likely to make or break the design
1. **First screen:** action-led (call, WhatsApp, request) versus a slogan hero. Decision: action-led.
2. **Form length:** the fewest fields that still let the clinic act. Name, phone, day/time, optional note. No medical history.
3. **Honest confirmation:** the page must say "request received by this demo" clearly. A fake "confirmed" would break trust and the SPEC.
4. **Switcher scope:** 32 theme combinations must not erode legibility or contrast. Moods change shape and rhythm, never the minimum contrast or text size.
5. **Expressive motion versus a stressed reader:** motion should feel soothing, never block a booking, and fully step aside under reduced motion.

## Sources opened or excerpted (search excerpts)
- https://ixd.prattsi.org/2022/09/design-critique-zocdoc-ios-app%ef%bf%bc/
- https://ixd.prattsi.org/2022/01/design-critique-zocdoc-web/
- https://www.zocdoc.com/resources/blog/article/high-converting-healthcare-booking-experience-looks-like/
- https://www.zocdoc.com/resources/blog/article/patient-booking-bottlenecks/
- https://medium.com/doctolib/how-we-design-forms-at-doctolib-ae946e17be3f
- https://maze.co/customers/doctolib-mobile-navigation
- https://app.uxcel.com/showcase/healthcare-desktop-mobile-app-uxui-design-292
