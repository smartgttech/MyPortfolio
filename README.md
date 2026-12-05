# Portfolio Julien Akim Ekame (Nuxt 4)

## Lancer en local
```
npm install
cp .env.example .env     # puis renseigner NUXT_ADMIN_PASSWORD et NUXT_ADMIN_SECRET
npm run dev
```
Site : http://localhost:3000 · Administration : http://localhost:3000/admin
En local, les données sont enregistrées dans `.data/` (fichiers).

## Déployer sur Vercel
1. Poussez le dossier sur GitHub et importez-le dans Vercel (Nuxt est détecté seul).
2. Vercel > Storage : ajoutez une base **Upstash Redis**. Elle fournit `KV_REST_API_URL` et `KV_REST_API_TOKEN`. Sans elle, les projets ajoutés depuis /admin ne sont pas conservés.
3. Variables d'environnement : `NUXT_ADMIN_PASSWORD`, `NUXT_ADMIN_SECRET` (longue chaîne aléatoire), et si besoin `NUXT_PUBLIC_WHATSAPP` (ex. 2376XXXXXXXX, sans +) et `NUXT_PUBLIC_FORM_ENDPOINT` (URL Formspree ou équivalent ; vide = ouverture du client mail).
4. Déposez votre CV dans `public/cv.pdf`.

## Ajouter un projet
Allez sur `/admin`, connectez-vous, « Ajouter un projet », remplissez les champs, ajoutez des images (URL ou fichier, redimensionné en WebP 960 px), puis « Enregistrer ». Le site se met à jour en moins d'une minute (cache de 60 s).

## Contenu et performance
- Projets de départ : `server/utils/seed.ts` (utilisés tant que rien n'est enregistré). Textes fixes : `app/composables/useLang.ts`.
- Les images `public/img/*.svg` sont des illustrations générées : remplacez-les par de vraies captures depuis /admin.
- La 3D (three.js) est un chunk séparé, chargé seulement hors 3G, hors économie de données, hors « réduire les animations ».
- Le formulaire de login /admin n'a pas de limitation de tentatives : choisissez un mot de passe long.
"# MyPortfolio" 
