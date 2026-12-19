# Portfolio — AKIM EKAME EMILE JULIEN

Nuxt 4 portfolio with dedicated pages for projects, expertise, professional background, about and contact.

## Run locally

- Node.js 22.22.3 or newer (required by the installed Nuxt 4 toolchain)
- `npm ci`
- `npm run dev`
- `npm run build`

## Personal assets to replace

- Replace the portrait placeholders in `app/pages/index.vue` and `app/pages/a-propos.vue` with your own optimized photograph. Keep the portrait frame dimensions to preserve the composition.
- The current display typeface is Manrope and the body typeface is DM Sans. To use the exact MONARQ heading typeface, place its licensed WOFF2 file in `public/fonts/` and update `--display` in `app/assets/css/main.css` with an `@font-face` declaration.
- `public/cv.pdf` is a styled, English-language, one-page international CV. It contains only the supplied experience and project status information.

## Project status accuracy

MONARQ is deployed and evolving; Ovialys is in development and locally tested, not in production; Booking Land is online but not fully functional; SmartBrief Africa and HIVE are in development; reserv_ai and ARS-1 are experiments. The salon AI mini-agent remains separately labeled as a prototype until its relationship to reserv_ai is confirmed.

## Contact

The contact form opens the user's mail client unless `NUXT_PUBLIC_FORM_ENDPOINT` is configured through the public runtime config. Public email and phone are displayed as explicitly approved.
