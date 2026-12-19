<script setup lang="ts">
const route = useRoute()
const { lang, toggle } = useLang()
const theme = ref<'dark' | 'light'>('dark')
onMounted(() => { theme.value = document.documentElement.dataset.theme === 'light' ? 'light' : 'dark' })
const toggleTheme = () => { theme.value = theme.value === 'dark' ? 'light' : 'dark'; document.documentElement.dataset.theme = theme.value; try { localStorage.setItem('portfolio-theme', theme.value) } catch {} }
const { data: projects } = await useFetch<any[]>('/api/projects', { default: () => [] })
const project = computed(() => projects.value.find((p) => p.id === route.params.slug))
if (!project.value) throw createError({ statusCode: 404, statusMessage: 'Projet introuvable' })
const localize = (v: any) => typeof v === 'string' ? v : (v?.[lang.value] || '')
const title = computed(() => `${project.value?.name} — AKIM EKAME EMILE JULIEN`)
useHead(() => ({ title: title.value, meta: [{ name: 'description', content: project.value?.[lang.value] || '' }] }))
const label = computed(() => ({ fr: { context: 'Contexte', challenge: 'Enjeu', approach: 'Approche', role: 'Contribution', status: 'État du projet', back: 'Tous les projets', stack: 'Technologies' }, en: { context: 'Context', challenge: 'Challenge', approach: 'Approach', role: 'Contribution', status: 'Project status', back: 'All projects', stack: 'Technologies' } }[lang.value]))
</script>
<template>
  <main v-if="project" class="case-page">
    <header><div class="w"><nav><NuxtLink to="/" class="brand">JAE<span>.</span></NuxtLink><NuxtLink to="/#projets" class="back-link">← {{ label.back }}</NuxtLink><div class="case-controls"><button class="sm" @click="toggle">{{ lang === 'fr' ? 'EN' : 'FR' }}</button><button class="sm" @click="toggleTheme">{{ theme === 'dark' ? '☼' : '◐' }}</button></div></nav></div></header>
    <section class="case-hero"><div class="w">
      <p class="eyebrow">{{ project.category }} <span>·</span> {{ project.status === 'experiment' ? (lang === 'fr' ? 'Expérimentation' : 'Experiment') : project.status === 'wip' ? (lang === 'fr' ? 'En ligne · en cours' : 'Online · ongoing') : (lang === 'fr' ? 'En développement' : 'In development') }}</p>
      <h1>{{ project.name }}</h1><p class="case-lead">{{ localize(project) }}</p>
      <div class="case-actions"><a v-if="project.url" class="btn p" :href="project.url" target="_blank" rel="noopener">{{ lang === 'fr' ? 'Visiter le projet' : 'Visit project' }} ↗</a><a v-if="project.github" class="btn" :href="project.github" target="_blank" rel="noopener">GitHub ↗</a></div>
      <div v-if="project.images?.length" class="case-gallery"><img v-for="src in project.images" :key="src" :src="src" :alt="project.name" loading="lazy"></div>
    </div></section>
    <section class="case-body"><div class="w case-grid">
      <div class="case-copy">
        <article><p class="eyebrow">01 / {{ label.context }}</p><p>{{ localize(project.context) }}</p></article>
        <article><p class="eyebrow">02 / {{ label.challenge }}</p><p>{{ localize(project.challenge) }}</p></article>
        <article><p class="eyebrow">03 / {{ label.approach }}</p><p>{{ localize(project.approach) }}</p></article>
      </div>
      <aside class="case-aside">
        <div><small>{{ label.role }}</small><p>{{ project.role }}</p></div>
        <div><small>{{ label.status }}</small><p>{{ localize(project.statusNote) }}</p></div>
        <div><small>{{ label.stack }}</small><div class="tg"><span v-for="tech in project.stack" :key="tech">{{ tech }}</span></div></div>
        <div v-if="project.features?.[lang]?.length"><small>{{ lang === 'fr' ? 'Fonctionnalités' : 'Features' }}</small><ul><li v-for="feature in project.features[lang]" :key="feature">{{ feature }}</li></ul></div>
      </aside>
    </div></section>
    <footer><div class="w"><NuxtLink to="/#projets">← {{ label.back }}</NuxtLink><span>© 2026 AKIM EKAME EMILE JULIEN</span></div></footer>
  </main>
</template>
