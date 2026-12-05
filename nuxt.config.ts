const kvUrl = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL
const kvToken = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN

export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  css: ['~/assets/css/main.css'],
  devtools: { enabled: false },
  runtimeConfig: { adminPassword: '', adminSecret: '', public: { formEndpoint: '', whatsapp: '237XXXXXXXXX' } }, // NUXT_ADMIN_PASSWORD, NUXT_ADMIN_SECRET, NUXT_PUBLIC_FORM_ENDPOINT, NUXT_PUBLIC_WHATSAPP
  app: {
    head: {
      title: 'Julien Akim Ekame, Développeur FullStack & Product Owner',
      htmlAttrs: { lang: 'fr' },
      meta: [
        { name: 'description', content: "Portfolio de Julien Akim Ekame : plateformes SaaS Django et Nuxt pour l'Afrique." },
        { name: 'theme-color', content: '#0c0818' }
      ],
      link: [{ rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }]
    }
  },
  // Page d'accueil servie depuis le cache 60 s : rapide en 3G, les modifs admin apparaissent en moins d'une minute
  routeRules: { '/': { swr: 60 }, '/admin': { ssr: false }, '/img/**': { headers: { 'cache-control': 'public, max-age=31536000, immutable' } } },
  nitro: {
    compressPublicAssets: true,
    storage: kvUrl ? { data: { driver: 'upstash', url: kvUrl, token: kvToken } } : {},
    devStorage: { data: { driver: 'fs', base: './.data' } }
  }
})
