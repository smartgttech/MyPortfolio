# Portfolio — AKIM EKAME EMILE JULIEN

Portfolio bilingue FR/EN réalisé avec Nuxt 4 et Vue 3.

## Lancer en local

Prérequis : Node.js >= 22.22.3.

```bash
npm install
cp .env.example .env
# Renseigner NUXT_ADMIN_PASSWORD et NUXT_ADMIN_SECRET
npm run dev
```

Site : http://localhost:3000 · Administration : http://localhost:3000/admin

En local, les données sont enregistrées dans `.data/`.

## Déploiement Vercel

1. Importer le dépôt GitHub dans Vercel.
2. Ajouter Upstash Redis et configurer `KV_REST_API_URL` et `KV_REST_API_TOKEN` pour conserver les projets édités.
3. Définir `NUXT_ADMIN_PASSWORD` et `NUXT_ADMIN_SECRET`.
4. Configurer `NUXT_PUBLIC_FORM_ENDPOINT` si un service de formulaire externe est utilisé. Sinon, le formulaire ouvre le client mail.

## Projets et études de cas

- Les projets initiaux sont définis dans `server/utils/seed.ts`.
- Les études de cas sont générées par `app/pages/projects/[slug].vue`.
- Les statuts distinguent les projets en ligne, en développement et les expérimentations.
- Les modifications éditoriales sont accessibles depuis `/admin`.

## Personnalisation

- Les textes bilingues sont dans `app/composables/useLang.ts`.
- Le thème clair/sombre est mémorisé localement.
- La photographie personnelle peut remplacer le bloc `.portrait-slot` dans `app/pages/index.vue`.
- La police de titres est pilotée par `--monarq-heading-font` dans `app/assets/css/main.css`. Renseigner la famille exacte et ajouter son fichier local si nécessaire pour reprendre la typographie MONARQ à l’identique.
- Le CV PDF est dans `public/cv.pdf`.

## Notes de qualité

Les dépendances de build doivent être installées avec Node.js >= 22.22.3. Le build de production n’a pas pu être exécuté dans l’environnement de préparation : l’installation npm a expiré et le cache local ne contient pas toutes les dépendances. Les scripts TypeScript ont toutefois été passés au transpileur TypeScript sans erreur de syntaxe.
