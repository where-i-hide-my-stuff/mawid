# Plain-words guide

**Change the phone, WhatsApp or email:** open `src/config/contact.ts`, type the value between the quotes, save. WhatsApp uses digits only with the country code (no spaces). Until a value is set, its button stays greyed out with a dashed border and the footer says it is not set. Never type a made-up number.

**Change any text:** `src/content/copy.ts` holds every heading, button and message. Change the words between quotes. Keep messages honest: this prototype must not say anything was sent or saved.

**Change doctors, specialties or FAQ:** `src/content/data.ts`. Copy a block, edit it. The file checks itself, so a typo stops the build instead of breaking the site. Replace demo names, remove "(demo)" notes only when the information is real.

**Change colors, fonts, shapes:** `tokens/build-tokens.mjs`. Edit a hex value or font, then run `npm run tokens`. It rebuilds all 32 themes and tells you if any combination fails contrast. Do not edit `src/styles/tokens.css` by hand.

**Change the default look:** in `src/theme/theme.tsx` change `DEFAULT` (and the three `data-` values in `index.html`).

**Change the business name:** search for "Mawid" (a handful of places: copy.ts, Layout, index.html).

**Fonts:** the prototype uses system fonts. For the real site, self-host open-license fonts (for example Figtree and Fraunces) in `public/fonts` and set them in the tokens.
