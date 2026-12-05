export default defineNuxtPlugin((nuxt) => {
  let io: IntersectionObserver | undefined
  nuxt.vueApp.directive('reveal', {
    // Masque seulement ce qui est sous la ligne de flottaison, après hydratation : le contenu reste lisible sans JS et en 3G
    mounted(el: HTMLElement) {
      if (matchMedia('(prefers-reduced-motion:reduce)').matches || el.getBoundingClientRect().top < innerHeight * 0.92) return
      io ||= new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io!.unobserve(e.target) } }), { threshold: 0.12, rootMargin: '0px 0px -6% 0px' })
      el.classList.add('rv'); io.observe(el)
    },
    getSSRProps: () => ({})
  })
})
