<script setup lang="ts">
// Chargée seulement côté client, et seulement si la connexion et l'appareil le permettent
const emit = defineEmits<{ ready: [] }>()
const cv = ref<HTMLCanvasElement>()
let stop = () => {}
onMounted(() => {
  const c: any = (navigator as any).connection || {}
  const slow = c.saveData || /(^|-)(slow-2g|2g|3g)$/.test(c.effectiveType || '') || ((navigator as any).deviceMemory && (navigator as any).deviceMemory < 2)
  if (slow || matchMedia('(prefers-reduced-motion:reduce)').matches) return
  const run = async () => {
    const T = await import('three')
    let R: any
    try { R = new T.WebGLRenderer({ canvas: cv.value!, alpha: true, antialias: false, powerPreference: 'low-power' }) } catch { return }
    emit('ready')
    const sc = new T.Scene(), cam = new T.PerspectiveCamera(45, 1, .1, 100); cam.position.z = 7
    R.setPixelRatio(Math.min(devicePixelRatio, 1.5))
    const g = new T.Group(); sc.add(g)
    const ico = new T.Mesh(new T.IcosahedronGeometry(1.7, 1), new T.MeshBasicMaterial({ color: 0x8b5cf6, wireframe: true })); g.add(ico)
    const core = new T.Mesh(new T.OctahedronGeometry(.8, 0), new T.MeshBasicMaterial({ color: 0xff6b5e, wireframe: true })); g.add(core)
    const ring = new T.Mesh(new T.TorusGeometry(2.6, .012, 8, 120), new T.MeshBasicMaterial({ color: 0xff6b5e })); ring.rotation.x = 1.2; g.add(ring)
    const pos = new Float32Array(450 * 3).map(() => (Math.random() - .5) * 16)
    const pg = new T.BufferGeometry(); pg.setAttribute('position', new T.BufferAttribute(pos, 3))
    const pts = new T.Points(pg, new T.PointsMaterial({ color: 0xb79cff, size: .03 })); sc.add(pts)
    let mx = 0, my = 0, vis = true, t0 = 0, raf = 0
    const rs = () => { const r = cv.value!.getBoundingClientRect(); R.setSize(r.width, r.height, false); cam.aspect = r.width / r.height; cam.updateProjectionMatrix(); g.position.x = r.width > 760 ? 2.6 : 0 }
    const mm = (e: PointerEvent) => { mx = e.clientX / innerWidth - .5; my = e.clientY / innerHeight - .5 }
    rs(); addEventListener('resize', rs); addEventListener('pointermove', mm, { passive: true })
    const io = new IntersectionObserver((a) => { vis = a[0].isIntersecting }); io.observe(cv.value!)
    const loop = (t: number) => {
      raf = requestAnimationFrame(loop); if (!vis || document.hidden) return
      const d = (t - t0) / 1000; t0 = t
      ico.rotation.y += d * .25; ico.rotation.x += d * .1; core.rotation.y -= d * .6; ring.rotation.z += d * .3; pts.rotation.y += d * .02
      g.rotation.y += (mx * .8 - g.rotation.y) * .04; g.rotation.x += (my * .5 - g.rotation.x) * .04
      R.render(sc, cam)
    }
    raf = requestAnimationFrame(loop)
    stop = () => { cancelAnimationFrame(raf); removeEventListener('resize', rs); removeEventListener('pointermove', mm); io.disconnect(); R.dispose() }
  }
  'requestIdleCallback' in window ? requestIdleCallback(run, { timeout: 2500 }) : setTimeout(run, 1500)
})
onBeforeUnmount(() => stop())
</script>
<template><canvas id="cv3" ref="cv" aria-hidden="true" /></template>
