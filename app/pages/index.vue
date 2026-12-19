<script setup lang="ts">
const { lang, t, toggle, init } = useLang()
const cfg = useRuntimeConfig().public
const { data: projects } = await useFetch<any[]>('/api/projects', { default: () => [] })
const hasWebgl = ref(false)
const playing = reactive<Record<string, boolean>>({})
const poster = (v: string) => (v.startsWith('/') ? v.replace(/\.\w+$/, '.jpg') : '')
const status = ref('')
const theme = ref<'dark' | 'light'>('dark')
const toggleTheme = () => { theme.value = theme.value === 'dark' ? 'light' : 'dark'; document.documentElement.dataset.theme = theme.value; try { localStorage.setItem('portfolio-theme', theme.value) } catch {} }
const ri = ref(0), prog = ref<HTMLElement>(), glow = ref<HTMLElement>()
const stackWords = ['Django', 'Nuxt 4', 'Vue', 'TypeScript', 'PostgreSQL', 'django-tenants', 'DRF', 'Tailwind CSS', 'FastAPI', 'React', 'Multi-tenant', 'SaaS']
onMounted(() => {
  init()
  try { theme.value = localStorage.getItem('portfolio-theme') === 'light' ? 'light' : 'dark' } catch {}
  document.documentElement.dataset.theme = theme.value
  const rm = matchMedia('(prefers-reduced-motion:reduce)').matches
  if (!rm) setInterval(() => { ri.value = (ri.value + 1) % 3 }, 2600)
  let raf = 0
  addEventListener('scroll', () => { if (raf) return; raf = requestAnimationFrame(() => { raf = 0; const h = document.documentElement; if (prog.value) prog.value.style.transform = `scaleX(${h.scrollTop / (h.scrollHeight - h.clientHeight || 1)})` }) }, { passive: true })
  if (!rm && matchMedia('(hover:hover)').matches) addEventListener('pointermove', (e) => { if (glow.value) glow.value.style.transform = `translate(${e.clientX - 200}px,${e.clientY - 200}px)` }, { passive: true })
})
useHead(() => ({ title: lang.value === 'fr' ? 'AKIM EKAME EMILE JULIEN, Développeur FullStack & Product Owner' : 'AKIM EKAME EMILE JULIEN, FullStack Developer & Product Owner' }))
const send = async (e: Event) => {
  const f = e.target as HTMLFormElement, d = new FormData(f)
  const v = (k: string) => String(d.get(k) || '').trim()
  if (!v('name') || !v('subject') || !v('message') || !/^\S+@\S+\.\S+$/.test(v('email'))) { status.value = t.value.err; return }
  if (cfg.formEndpoint) {
    try { const r = await fetch(cfg.formEndpoint, { method: 'POST', body: d, headers: { Accept: 'application/json' } }); status.value = r.ok ? t.value.sent : t.value.err; if (r.ok) f.reset() } catch { status.value = t.value.err }
  } else {
    location.href = `mailto:hosjosplatform@gmail.com?subject=${encodeURIComponent(v('subject'))}&body=${encodeURIComponent(v('message') + `\n\n${v('name')} <${v('email')}>`)}`
    status.value = t.value.ok
  }
}
</script>
<template>
  <div>
    <div ref="prog" class="prog" /><div ref="glow" class="glow" aria-hidden="true" />
    <header><div class="w"><nav aria-label="Navigation">
      <b>JAE<i>.</i></b>
      <a class="h" href="#projets">{{ t.projets }}</a><a class="h" href="#competences">{{ t.comp }}</a><a class="h" href="#apropos">{{ t.about }}</a>
      <a class="h" href="#experience">{{ t.experience }}</a><a class="h" href="#cv">CV</a><a href="#contact">{{ t.contact }}</a>
      <button class="sm" aria-label="Français / English" @click="toggle">{{ lang === 'fr' ? 'EN' : 'FR' }}</button><button class="sm theme-toggle" :aria-label="t.theme" @click="toggleTheme">{{ theme === 'dark' ? '☼' : '◐' }}</button>
    </nav></div></header>

    <main>
      <section id="hero" style="padding:0">
        <div class="floor" aria-hidden="true" /><div class="blob b1" aria-hidden="true" /><div class="blob b2" aria-hidden="true" />
        <ClientOnly><HeroScene @ready="hasWebgl = true" /></ClientOnly>
        <div v-if="!hasWebgl" class="orb" aria-hidden="true" />
        <aside class="hero-ui" aria-hidden="true">
          <div class="ui-head"><span><i />CORE STACK</span><small>01 / 03</small></div>
          <div class="ui-stack">
            <span><i>01</i><b>Django</b><small>API · DATA</small></span>
            <span><i>02</i><b>Nuxt 4</b><small>INTERFACE</small></span>
            <span><i>03</i><b>AI / SaaS</b><small>PRODUCT</small></span>
          </div>
          <div class="ui-foot"><span>ENGINEERED TO SCALE</span><span class="ui-wave"><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /></span></div>
        </aside>
        <div class="w"><div class="hc">
          <p class="lead hi">{{ t.hi }} <span class="role"><Transition name="rl" mode="out-in"><b :key="ri + lang">{{ t.roles[ri] }}</b></Transition></span></p>
          <h1>{{ t.h1a }} <span class="gr">{{ t.h1b }}</span></h1>
          <p class="lead">{{ t.lead }}</p>
          <div class="ba"><a class="btn p" href="#projets">{{ t.see }}</a><a class="btn" href="#contact">{{ t.touch }}</a></div>
        </div></div>
        <a class="scr" href="#projets" aria-label="Scroll"><i /></a>
      </section>

      <div class="mq" aria-hidden="true"><div><span v-for="(k, i) in [...stackWords, ...stackWords]" :key="i">{{ k }}</span></div></div>

      <section id="projets"><div class="w">
        <h2 v-reveal>{{ t.projets }}</h2><p v-reveal class="sub">{{ t.pSub }}</p>
        <div class="plist"><ProjectCard v-for="p in projects.filter((x) => !x.compact)" :key="p.id" :p="p" /></div>
        <h3 v-if="projects.some((x) => x.compact)" v-reveal class="mh">{{ t.more }}</h3>
        <div class="plist sm"><ProjectCard v-for="p in projects.filter((x) => x.compact)" :key="p.id" :p="p" /></div>
      </div></section>

      <section id="competences"><div class="w">
        <h2 v-reveal>{{ t.comp }}</h2><p v-reveal class="sub">{{ t.cSub }}</p>
        <div class="grid" style="perspective:none">
          <div v-for="(g, i) in t.grp" :key="g[0]" v-reveal class="card" :style="{ '--d': i }"><div class="cb"><h3>{{ g[0] }}</h3><div class="tg"><span v-for="k in g[1]" :key="k">{{ k }}</span></div></div></div>
        </div>
      </div></section>

      <section id="demo"><div class="w">
        <h2 v-reveal>{{ t.demo }}</h2><p v-reveal class="sub">{{ t.dSub }}</p>
        <div class="grid dm" style="perspective:none">
          <figure v-for="(p, i) in projects.filter((x) => x.video)" :key="p.id" v-reveal class="card vd" :style="{ '--d': i % 3 }">
            <div class="vf"><video v-if="playing[p.id]" :src="p.video" :poster="poster(p.video)" autoplay muted loop playsinline controls :aria-label="p.name" />
              <button v-else class="pl2" :aria-label="`${t.play} : ${p.name}`" @click="playing[p.id] = true"><img v-if="poster(p.video)" :src="poster(p.video)" :alt="p.name" width="640" height="400" loading="lazy" decoding="async"><span class="pb">▶</span></button></div>
            <figcaption><b>{{ p.name }}</b><small>{{ t.dNote }}</small></figcaption>
          </figure>
        </div>
      </div></section>

      <section id="apropos" class="alt"><div class="w two">
        <div><h2 v-reveal>{{ t.about }}</h2><p v-reveal class="sub" style="margin-bottom:14px">{{ t.a1 }}</p><p v-reveal class="sub">{{ t.a2 }}</p></div>
        <div class="portrait-slot"><div class="portrait-mark">JAE</div><span>{{ t.photo }}</span><small>{{ t.photoNote }}</small></div>
      </div></section>

      <section id="experience"><div class="w two">
        <div><h2 v-reveal>{{ t.experience }}</h2><article v-for="(item, i) in t.work" :key="item[0]" v-reveal class="timeline-item" :style="{ '--d': i }"><div class="timeline-top"><b>{{ item[0] }}</b><small>{{ item[2] }}</small></div><strong>{{ item[1] }}</strong><p>{{ item[3] }}</p></article></div>
        <div><h2 v-reveal>{{ t.education }}</h2><article v-for="item in t.studies" :key="item[0]" v-reveal class="timeline-item"><div class="timeline-top"><b>{{ item[0] }}</b><small>{{ item[2] }}</small></div><p>{{ item[1] }}</p></article><h3 class="mh">{{ t.languages }}</h3><ul class="language-list"><li v-for="item in t.langs" :key="item">{{ item }}</li></ul></div>
      </div></section>

      <section id="cv"><div class="w">
        <h2 v-reveal>CV</h2><p v-reveal class="sub">{{ t.cvSub }}</p>
        <a class="btn p" href="/cv.pdf" download>{{ t.cv }}</a>
      </div></section>

      <section id="contact" class="alt"><div class="w two">
        <div><h2 v-reveal>Contact</h2><p v-reveal class="sub">{{ t.ctSub }}</p>
          <p><a href="mailto:hosjosplatform@gmail.com">hosjosplatform@gmail.com</a></p>
          <p><a href="tel:+237686852808">+237 686 852 808</a></p><br>
          <div class="social-links"><a href="https://www.linkedin.com/in/emilejulienakimekame2621/" target="_blank" rel="noopener">LinkedIn ↗</a><a href="https://github.com/smartgttech" target="_blank" rel="noopener">GitHub ↗</a><a href="https://web.facebook.com/profile.php?id=61597658520652" target="_blank" rel="noopener">Facebook ↗</a></div><a class="btn" href="https://wa.me/237686852808" target="_blank" rel="noopener">WhatsApp</a></div>
        <form novalidate @submit.prevent="send">
          <label>{{ t.name }}<input name="name" required autocomplete="name"></label>
          <label>Email<input name="email" type="email" required autocomplete="email"></label>
          <label>{{ t.subject }}<input name="subject" required></label>
          <label>Message<textarea name="message" required style="min-height:130px" /></label>
          <button class="btn p" type="submit">{{ t.send }}</button>
          <p class="msg" role="status">{{ status }}</p>
        </form>
      </div></section>
    </main>
    <footer><div class="w">© 2026 AKIM EKAME EMILE JULIEN</div></footer>
  </div>
</template>
