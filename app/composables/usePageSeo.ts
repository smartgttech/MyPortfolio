export interface PageSeoOptions {
  title: MaybeRefOrGetter<string>
  description: MaybeRefOrGetter<string>
  path?: MaybeRefOrGetter<string>
  type?: 'website' | 'article'
}

export function usePageSeo(options: PageSeoOptions) {
  const config = useRuntimeConfig()
  const route = useRoute()
  const siteUrl = String(config.public.siteUrl || '').replace(/\/$/, '')
  const canonical = computed(() => siteUrl ? `${siteUrl}${toValue(options.path) || route.path}` : undefined)

  useSeoMeta({
    title: options.title,
    description: options.description,
    ogTitle: options.title,
    ogDescription: options.description,
    ogType: options.type || 'website',
    ogUrl: canonical,
    ogLocale: 'fr_FR',
    twitterCard: 'summary',
    twitterTitle: options.title,
    twitterDescription: options.description,
    robots: 'index, follow, max-image-preview:large'
  })

  useHead(() => ({
    link: canonical.value ? [{ rel: 'canonical', href: canonical.value }] : [],
    meta: [
      { name: 'author', content: 'Akim Ekame Emile Julien' },
      { name: 'geo.region', content: 'CM-LT' },
      { name: 'geo.placename', content: 'Douala, Cameroun' }
    ]
  }))
}
