<script setup lang="ts">
const { lang, t, toggle, init } = useLang()
const cfg = useRuntimeConfig().public
const { data: projects } = await useFetch<any[]>('/api/projects', { default: () => [] })
const hasWebgl = ref(false)
const status = ref('')
const ri = ref(0), prog = ref<HTMLElement>(), glow = ref<HTMLElement>()
const stackWords = ['Django', 'Nuxt 4', 'Vue', 'TypeScript', 'PostgreSQL', 'django-tenants', 'DRF', 'Tailwind CSS', 'FastAPI', 'React', 'Multi-tenant', 'SaaS']
onMounted(() => {
  init()
  const rm = matchMedia('(prefers-reduced-motion:reduce)').matches
  if (!rm) setInterval(() => { ri.value = (ri.value + 1) % 3 }, 2600)
  let raf = 0
  addEventListener('scroll', () => { if (raf) return; raf = requestAnimationFrame(() => { raf = 0; const h = document.documentElement; if (prog.value) prog.value.style.transform = `scaleX(${h.scrollTop / (h.scrollHeight - h.clientHeight || 1)})` }) }, { passive: true })
  if (!rm && matchMedia('(hover:hover)').matches) addEventListener('pointermove', (e) => { if (glow.value) glow.value.style.transform = `translate(${e.clientX - 200}px,${e.clientY - 200}px)` }, { passive: true })
})
useHead(() => ({ title: lang.value === 'fr' ? 'Julien Akim Ekame, Développeur FullStack & Product Owner' : 'Julien Akim Ekame, FullStack Developer & Product Owner' }))
const send = async (e: Event) => {
  const f = e.target as HTMLFormElement, d = new FormData(f)
  const v = (k: string) => String(d.get(k) || '').trim()
  if (!v('name') || !v('subject') || !v('message') || !/^\S+@\S+\.\S+$/.test(v('email'))) { status.value = t.value.err; return }
  if (cfg.formEndpoint) {
    try { const r = await fetch(cfg.formEndpoint, { method: 'POST', body: d, headers: { Accept: 'application/json' } }); status.value = r.ok ? t.value.sent : t.value.err; if (r.ok) f.reset() } catch { status.value = t.value.err }
  } else {
    location.href = `mailto:jakim2621@gmail.com?subject=${encodeURIComponent(v('subject'))}&body=${encodeURIComponent(v('message') + `\n\n${v('name')} <${v('email')}>`)}`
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
      <a class="h" href="#blog">Blog</a><a class="h" href="#cv">CV</a><a href="#contact">{{ t.contact }}</a>
      <button class="sm" aria-label="Français / English" @click="toggle">{{ lang === 'fr' ? 'EN' : 'FR' }}</button>
    </nav></div></header>

    <main>
      <section id="hero" style="padding:0">
        <div class="floor" aria-hidden="true" /><div class="blob b1" aria-hidden="true" /><div class="blob b2" aria-hidden="true" />
        <ClientOnly><HeroScene @ready="hasWebgl = true" /></ClientOnly>
        <div v-if="!hasWebgl" class="orb" aria-hidden="true" />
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
        <div class="plist"><ProjectCard v-for="p in projects" :key="p.id" :p="p" /></div>
      </div></section>

      <section id="competences" class="alt"><div class="w">
        <h2 v-reveal>{{ t.comp }}</h2><p v-reveal class="sub">{{ t.cSub }}</p>
        <div class="grid" style="perspective:none">
          <div v-reveal class="card" style="--d:0"><div class="cb"><h3>Backend</h3><div class="tg"><span>Python</span><span>Django</span><span>DRF</span><span>FastAPI</span><span>PostgreSQL</span><span>django-tenants</span></div></div></div>
          <div v-reveal class="card" style="--d:1"><div class="cb"><h3>Frontend</h3><div class="tg"><span>Nuxt 4</span><span>Vue</span><span>React</span><span>TypeScript</span><span>Tailwind CSS</span></div></div></div>
          <div v-reveal class="card" style="--d:2"><div class="cb"><h3>{{ t.prod }}</h3><div class="tg"><span>Multi-tenant</span><span>SaaS</span><span>Audits</span><span>Roadmaps</span></div></div></div>
        </div>
      </div></section>

      <section id="apropos"><div class="w two">
        <div><h2 v-reveal>{{ t.about }}</h2><p v-reveal class="sub" style="margin-bottom:14px">{{ t.a1 }}</p><p v-reveal class="sub">{{ t.a2 }}</p></div>
        <div class="ph" role="img" aria-label="Photo"><span>{{ t.photo }}</span></div>
      </div></section>

      <section id="blog" class="alt"><div class="w">
        <h2 v-reveal>Blog</h2><p v-reveal class="sub">{{ t.bSub }}</p>
        <details v-for="(b, i) in t.b" :key="b[0]" v-reveal class="pst" :style="{ '--d': i }"><summary>{{ b[0] }}</summary><p>{{ b[1] }}</p></details>
      </div></section>

      <section id="cv"><div class="w">
        <h2 v-reveal>CV</h2><p v-reveal class="sub">{{ t.cvSub }}</p>
        <a class="btn p" href="/cv.pdf" download>{{ t.cv }}</a>
      </div></section>

      <section id="contact" class="alt"><div class="w two">
        <div><h2 v-reveal>Contact</h2><p v-reveal class="sub">{{ t.ctSub }}</p>
          <p><a href="mailto:jakim2621@gmail.com">jakim2621@gmail.com</a></p>
          <p><a href="mailto:hosjosplatform@gmail.com">hosjosplatform@gmail.com</a></p><br>
          <a class="btn" :href="`https://wa.me/${cfg.whatsapp}`" target="_blank" rel="noopener">WhatsApp</a></div>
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
    <footer><div class="w">© 2026 Julien Akim Ekame</div></footer>
  </div>
</template>
