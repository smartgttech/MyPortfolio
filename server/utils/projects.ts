import { SEED } from './seed'
const s = (v: unknown, n: number) => String(v ?? '').slice(0, n)
const lines = (a: unknown) => (Array.isArray(a) ? a : []).map((x) => s(x, 160)).filter(Boolean).slice(0, 12)
const bilingual = (v: any) => ({ fr: s(v?.fr, 1400), en: s(v?.en, 1400) })

export async function getProjects() {
  const stored = await useStorage('data').getItem<any[]>('projects')
  const list = Array.isArray(stored) ? stored : SEED
  // Keep the canonical public URL even when an older saved dataset still contains the previous address.
  return list.map((project) => {
    const canonical = SEED.find((item) => item.id === project?.id || item.name.toLowerCase() === String(project?.name || '').trim().toLowerCase())
    const generatedId = String(project?.name || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
    const normalized = { ...(canonical || {}), ...project, id: project?.id || canonical?.id || generatedId }
    for (const key of ['context', 'challenge', 'approach', 'statusNote'] as const) {
      normalized[key] = { ...(canonical?.[key] || {}), ...(project?.[key] || {}) }
    }
    const isBookingLand = normalized.id === 'booking-land' || normalized.name?.trim().toLowerCase() === 'booking land'
    return isBookingLand ? { ...normalized, url: 'https://bookingland.vercel.app' } : normalized
  })
}
export function sanitize(list: unknown) {
  if (!Array.isArray(list) || list.length > 30) throw createError({ statusCode: 400, statusMessage: 'Liste invalide' })
  return list.map((p: any, i) => {
    const isBookingLand = p?.id === 'booking-land' || s(p?.name, 80).trim().toLowerCase() === 'booking land'
    const url = isBookingLand ? 'https://bookingland.vercel.app' : s(p?.url, 300).trim()
    if (url && !/^https:\/\//.test(url)) throw createError({ statusCode: 400, statusMessage: `Lien invalide : ${s(p?.name, 40)}` })
    const github = s(p?.github, 300).trim()
    if (github && !/^https:\/\//.test(github)) throw createError({ statusCode: 400, statusMessage: `Lien GitHub invalide : ${s(p?.name, 40)}` })
    const video = s(p?.video, 300).trim()
    const status = ['live', 'wip', 'development', 'experiment'].includes(p?.status) ? p.status : (url ? 'live' : 'development')
    return {
      id: s(p?.id, 40) || `p${Date.now().toString(36)}${i}`, name: s(p?.name, 80), category: s(p?.category, 80),
      fr: s(p?.fr, 600), en: s(p?.en, 600), features: { fr: lines(p?.features?.fr), en: lines(p?.features?.en) },
      stack: lines(p?.stack), url, github, compact: !!p?.compact,
      video: /^(\/|https:\/\/)/.test(video) ? video : '', status,
      images: (Array.isArray(p?.images) ? p.images : []).map((x: unknown) => s(x, 300)).filter((x: string) => /^(\/|https:\/\/)/.test(x)).slice(0, 8),
      role: s(p?.role, 120), context: bilingual(p?.context), challenge: bilingual(p?.challenge), approach: bilingual(p?.approach), statusNote: bilingual(p?.statusNote)
    }
  })
}
