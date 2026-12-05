<script setup lang="ts">
const props = defineProps<{ p: any }>()
const { lang, t } = useLang()
const el = ref<HTMLElement>()
const idx = ref(0)
const n = computed(() => props.p.images?.length || 0)
const go = (i: number) => { if (!el.value) return; const k = (i + n.value) % n.value; el.value.scrollTo({ left: el.value.clientWidth * k, behavior: 'smooth' }) }
const onScroll = () => { if (el.value) idx.value = Math.round(el.value.scrollLeft / el.value.clientWidth) }
const card = ref<HTMLElement>()
const move = (e: MouseEvent) => { const c = card.value; if (!c) return; const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5; c.style.transform = `rotateY(${x * 10}deg) rotateX(${-y * 10}deg) translateZ(8px)` }
const leave = () => { if (card.value) card.value.style.transform = '' }
const status = computed(() => props.p.status === 'live' ? t.value.visit : props.p.status === 'wip' ? t.value.wip : t.value.soon)
</script>
<template>
  <article ref="card" class="card" @mousemove="move" @mouseleave="leave">
    <div v-if="n" class="car">
      <div ref="el" class="cs" tabindex="0" :aria-label="p.name" @scroll.passive="onScroll">
        <img v-for="(src, i) in p.images" :key="src" :src="src" :alt="`${p.name} ${i + 1}/${n}`" width="960" height="600" :loading="i ? 'lazy' : 'eager'" decoding="async">
      </div>
      <template v-if="n > 1">
        <button class="ar l" :aria-label="t.prev" @click="go(idx - 1)">‹</button>
        <button class="ar r" :aria-label="t.next" @click="go(idx + 1)">›</button>
        <div class="dots" aria-hidden="true"><i v-for="(_, i) in n" :key="i" :class="{ on: i === idx }" /></div>
      </template>
    </div>
    <div class="cb">
      <h3>{{ p.name }}</h3>
      <p>{{ p[lang] }}</p>
      <ul v-if="p.features?.[lang]?.length"><li v-for="f in p.features[lang]" :key="f">{{ f }}</li></ul>
      <div class="tg"><span v-for="s in p.stack" :key="s">{{ s }}</span></div>
      <a v-if="p.url" class="btn p cta" :href="p.url" target="_blank" rel="noopener">{{ t.visit }}</a>
      <span class="st" :class="p.status">{{ status }}</span>
    </div>
  </article>
</template>
