# Portfolio — AKIM EKAME EMILE JULIEN

Nuxt 4 portfolio with dedicated pages for projects, expertise, professional background, about and contact.

## Run locally

- Node.js 22.22.3 or newer (required by the installed Nuxt 4 toolchain)
- `npm ci`
- `npm run dev`
- `npm run build`

## Personal assets to replace

- Add your optimized portrait at `public/img/portrait.jpg`. The homepage hero automatically displays it inside the animated cinematic frame; if the file is absent, the designed placeholder remains visible. Replace the portrait placeholder on `app/pages/a-propos.vue` separately when ready.
- The current display typeface is Manrope and the body typeface is DM Sans. To use the exact MONARQ heading typeface, place its licensed WOFF2 file in `public/fonts/` and update `--display` in `app/assets/css/main.css` with an `@font-face` declaration.
- `public/cv.pdf` is a styled, English-language, one-page international CV. It contains only the supplied experience and project status information.

## Project status accuracy

MONARQ is deployed and evolving; Ovialys is in development and locally tested, not in production; Booking Land is online but not fully functional; SmartBrief Africa and HIVE are in development; reserv_ai and ARS-1 are experiments. The salon AI mini-agent remains separately labeled as a prototype until its relationship to reserv_ai is confirmed.

## Contact

The contact form opens the user's mail client unless `NUXT_PUBLIC_FORM_ENDPOINT` is configured through the public runtime config. Public email and phone are displayed as explicitly approved.


## Administration

The `/admin` route now includes a private editorial workspace for project identity, publication status, bilingual descriptions, case-study sections, technologies, features and image galleries. Configure `NUXT_ADMIN_PASSWORD` and `NUXT_ADMIN_SECRET` in the deployment environment. Existing project storage is retained; Booking Land is normalized to `https://bookingland.vercel.app` when read or saved.


## Référencement naturel (SEO)

- Configurez `NUXT_PUBLIC_SITE_URL` avec l’URL canonique publique du portfolio, sans slash final (ex. `https://votre-domaine.com`). Cette variable est utilisée pour les URL canoniques, le sitemap et les données structurées.
- Le sitemap est servi sur `/sitemap.xml` et inclut les pages publiques ainsi que les fiches projets. `/robots.txt` référence automatiquement ce sitemap et exclut l’administration.
- Après déploiement, vérifiez le domaine dans Google Search Console, soumettez `/sitemap.xml`, puis inspectez les URL principales pour demander leur indexation.
