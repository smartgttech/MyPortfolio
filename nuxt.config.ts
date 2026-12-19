const kvUrl = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL
const kvToken = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN

export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  css: ['~/assets/css/main.css'],
  devtools: { enabled: false },
  runtimeConfig: { adminPassword: '', adminSecret: '', public: { formEndpoint: '', whatsapp: '237686852808', siteUrl: process.env.NUXT_PUBLIC_SITE_URL || '' } },
  app: {
    head: {
      title: 'AKIM EKAME EMILE JULIEN — Développeur FullStack & Product Owner',
      htmlAttrs: { lang: 'fr' },
      meta: [
        { name: 'description', content: 'Portfolio de AKIM EKAME EMILE JULIEN, développeur FullStack et Product Owner basé à Douala, Cameroun. Projets web, SaaS, logiciels métier et expérimentations.' },
        { name: 'theme-color', content: '#090a10' },
        { name: 'author', content: 'Akim Ekame Emile Julien' },
        { name: 'robots', content: 'index, follow, max-image-preview:large' },
        { property: 'og:type', content: 'website' },
        { property: 'og:locale', content: 'fr_FR' },
        { name: 'twitter:card', content: 'summary' },

        { property: 'og:title', content: 'AKIM EKAME EMILE JULIEN — Développeur FullStack & Product Owner' },
        { property: 'og:description', content: 'Développeur FullStack et Product Owner à Douala, Cameroun. Conception et développement de produits numériques, plateformes SaaS et logiciels métier.' },
        { property: 'og:site_name', content: 'Akim Ekame Emile Julien — Portfolio' },
      ],
      link: [{ rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }]
    }
  },
  routeRules: { '/': { swr: 60 }, '/admin': { ssr: false }, '/img/**': { headers: { 'cache-control': 'public, max-age=31536000, immutable' } }, '/video/**': { headers: { 'cache-control': 'public, max-age=31536000, immutable' } } },
  nitro: {
    compressPublicAssets: true,
    storage: kvUrl ? { data: { driver: 'upstash', url: kvUrl, token: kvToken } } : {},
    devStorage: { data: { driver: 'fs', base: './.data' } }
  }
})
