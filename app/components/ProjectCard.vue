<script setup lang="ts">
const props = defineProps<{ p: any }>()
const { lang, t } = useLang()
const el = ref<HTMLElement>(), card = ref<HTMLElement>(), root = ref<HTMLElement>()
const idx = ref(0), hover = ref(false), vis = ref(false)
const n = computed(() => props.p.images?.length || 0)
const go = (i: number) => { if (!el.value) return; const k = (i + n.value) % n.value; el.value.scrollTo({ left: el.value.clientWidth * k, behavior: 'smooth' }) }
const onScroll = () => { if (el.value) idx.value = Math.round(el.value.scrollLeft / el.value.clientWidth) }
const move = (e: PointerEvent) => {
  if (e.pointerType === 'touch' || matchMedia('(prefers-reduced-motion: reduce)').matches) return
  const c = card.value; if (!c) return
  const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height
  c.style.setProperty('--mx', x * 100 + '%'); c.style.setProperty('--my', y * 100 + '%')
  c.style.transform = `rotateY(${(x - .5) * 8}deg) rotateX(${(.5 - y) * 8}deg)`
}
const leave = () => { hover.value = false; if (card.value) card.value.style.transform = '' }
const status = computed(() => props.p.status === 'live' ? t.value.live : props.p.status === 'wip' ? t.value.wip : props.p.status === 'experiment' ? t.value.experiment : props.p.status === 'development' ? t.value.development : t.value.development)
onMounted(() => {
  if (matchMedia('(prefers-reduced-motion:reduce)').matches || n.value < 2) return
  new IntersectionObserver((a) => { vis.value = a[0]!.isIntersecting }).observe(root.value!)
  const iv = setInterval(() => { if (vis.value && !hover.value && !document.hidden) go(idx.value + 1) }, 4200)
  onBeforeUnmount(() => clearInterval(iv))
})
</script>
<template>
  <div ref="root" v-reveal class="pw">
    <article ref="card" class="pc" :class="{ cp: p.compact }" @pointermove="move" @pointerenter="hover = true" @pointerleave="leave">
      <div class="pl">
        <div v-if="n" class="car">
          <div ref="el" class="cs" tabindex="0" :aria-label="p.name" @scroll.passive="onScroll">
            <img v-for="(src, i) in p.images" :key="src" :src="src" :alt="`${p.name} ${i + 1}/${n}`" width="960" height="600" :loading="i ? 'lazy' : 'eager'" decoding="async">
          </div>
          <template v-if="n > 1">
            <button class="ar l" :aria-label="t.prev" @click="go(idx - 1)">‹</button>
            <button class="ar r" :aria-label="t.next" @click="go(idx + 1)">›</button>
            <div class="dots"><button v-for="(_, i) in n" :key="i" :class="{ on: i === idx }" :aria-label="`${i + 1}/${n}`" @click="go(i)" /></div>
          </template>
        </div>
      </div>
      <div class="pr">
        <span class="st" :class="p.status"><i />{{ status }}</span>
        <h3>{{ p.name }}</h3>
        <small v-if="p.category" class="project-category">{{ p.category }}</small>
        <p class="pd">{{ p[lang] }}</p>
        <ul v-if="p.features?.[lang]?.length" class="ft"><li v-for="(f, k) in p.features[lang]" :key="f" :style="{ '--i': k }">{{ f }}</li></ul>
        <div class="tg"><span v-for="s in p.stack" :key="s">{{ s }}</span></div>
        <div class="ba"><NuxtLink class="btn cta" :to="`/projects/${p.id}`">{{ lang === 'fr' ? 'Étude de cas' : 'Case study' }} <span class="arw">→</span></NuxtLink><a v-if="p.url" class="btn p cta" :href="p.url" target="_blank" rel="noopener">{{ t.visit }} <span class="arw">→</span></a><a v-if="p.github" class="btn cta" :href="p.github" target="_blank" rel="noopener">GitHub</a></div>
      </div>
    </article>
  </div>
</template>
