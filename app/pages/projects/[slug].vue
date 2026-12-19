<script setup lang="ts">
const route = useRoute()
const { lang } = useLang()
const slug = computed(() => String(route.params.slug || ''))
const { data: projects } = await useFetch<any[]>('/api/projects', { default: () => [] })
const { data: defaults } = await useFetch<any[]>('/api/projects?seed=1', { default: () => [] })
const normalize = (value: unknown) => String(value || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-')
const project = computed(() => {
  const all = projects.value || []
  const primary = all.find((p) => p.id === slug.value || normalize(p.name) === slug.value || normalize(p.id) === slug.value)
  const fallback = (defaults.value || []).find((p) => p.id === slug.value || normalize(p.name) === slug.value || normalize(p.id) === slug.value)
  if (!primary) return fallback
  if (!fallback) return primary
  return { ...fallback, ...primary, id: primary.id || fallback.id, context: { ...fallback.context, ...primary.context }, challenge: { ...fallback.challenge, ...primary.challenge }, approach: { ...fallback.approach, ...primary.approach }, statusNote: { ...fallback.statusNote, ...primary.statusNote }, stack: primary.stack?.length ? primary.stack : fallback.stack, features: { ...fallback.features, ...primary.features } }
})
const localize = (value: any) => typeof value === 'string' ? value : (value?.[lang.value] || value?.fr || value?.en || '')
if (!project.value) throw createError({ statusCode: 404, statusMessage: 'Projet introuvable' })
usePageSeo({title:computed(()=>`${project.value?.name || 'Projet'} | Projet de développement logiciel — Akim Ekame Emile Julien`),description:computed(()=>localize(project.value?.fr)||'Étude de cas d’un projet numérique conçu et développé par Akim Ekame Emile Julien.'),path:computed(()=>`/projects/${slug.value}`),type:'article'})
const projectSchema=computed(()=>({'@context':'https://schema.org','@type':'CreativeWork',name:project.value?.name,description:localize(project.value?.fr),creator:{'@type':'Person',name:'Akim Ekame Emile Julien'},keywords:(project.value?.stack||[]).join(', '),url:project.value?.url||undefined}))
useHead(()=>({script:[{type:'application/ld+json',innerHTML:JSON.stringify(projectSchema.value)}]}))
const labels = computed(() => lang.value === 'fr'
  ? { context: 'Contexte', challenge: 'Enjeu', approach: 'Approche', role: 'Contribution', status: 'État du projet', back: 'Tous les projets', stack: 'Technologies', features: 'Fonctionnalités' }
  : { context: 'Context', challenge: 'Challenge', approach: 'Approach', role: 'Contribution', status: 'Project status', back: 'All projects', stack: 'Technologies', features: 'Features' })
const statusLabel = computed(() => ({ live: 'ONLINE', wip: 'ONLINE · IN DEVELOPMENT', experiment: 'EXPERIMENT', development: 'IN DEVELOPMENT' } as Record<string, string>)[project.value?.status] || 'PROJECT')
</script>
<template>
  <div class="page-shell"><SiteHeader />
    <main v-if="project" class="inner-page case-detail">
      <div class="case-topline"><NuxtLink to="/projects" class="text-link">← {{ labels.back }}</NuxtLink><span>{{ statusLabel }}</span></div>
      <div class="page-hero case-intro"><div class="section-kicker">{{ project.category }} · {{ project.role }}</div><h1>{{ project.name }}</h1><p>{{ localize(project) }}</p>
        <div class="case-actions"><a v-if="project.url" class="button button-solid" :href="project.url" target="_blank" rel="noopener">{{ lang === 'fr' ? 'Visiter le projet' : 'Visit project' }} ↗</a><a v-if="project.github" class="button" :href="project.github" target="_blank" rel="noopener">GitHub ↗</a></div>
      </div>
      <div v-if="project.images?.length" class="case-gallery"><img v-for="src in project.images" :key="src" :src="src" :alt="project.name" loading="lazy"></div>
      <div class="case-grid"><div class="case-copy">
        <article><p class="section-kicker">01 / {{ labels.context }}</p><p>{{ localize(project.context) }}</p></article>
        <article><p class="section-kicker">02 / {{ labels.challenge }}</p><p>{{ localize(project.challenge) }}</p></article>
        <article><p class="section-kicker">03 / {{ labels.approach }}</p><p>{{ localize(project.approach) }}</p></article>
      </div><aside class="case-aside"><div><small>{{ labels.role }}</small><p>{{ project.role }}</p></div><div><small>{{ labels.status }}</small><p>{{ localize(project.statusNote) }}</p></div><div><small>{{ labels.stack }}</small><div class="skill-pills"><span v-for="tech in project.stack" :key="tech">{{ tech }}</span></div></div><div v-if="project.features?.[lang]?.length"><small>{{ labels.features }}</small><ul><li v-for="feature in project.features[lang]" :key="feature">{{ feature }}</li></ul></div></aside></div>
    </main><SiteFooter />
  </div>
</template>
