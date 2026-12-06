const s = (v: unknown, n: number) => String(v ?? '').slice(0, n)
const lines = (a: unknown) => (Array.isArray(a) ? a : []).map((x) => s(x, 160)).filter(Boolean).slice(0, 12)

export async function getProjects() {
  return (await useStorage('data').getItem<any[]>('projects')) ?? SEED
}
export function sanitize(list: unknown) {
  if (!Array.isArray(list) || list.length > 30) throw createError({ statusCode: 400, statusMessage: 'Liste invalide' })
  return list.map((p: any, i) => {
    const url = s(p?.url, 300).trim()
    if (url && !/^https:\/\//.test(url)) throw createError({ statusCode: 400, statusMessage: `Lien invalide : ${s(p?.name, 40)}` })
    const github = s(p?.github, 300).trim()
    if (github && !/^https:\/\//.test(github)) throw createError({ statusCode: 400, statusMessage: `Lien GitHub invalide : ${s(p?.name, 40)}` })
    const video = s(p?.video, 300).trim()
    return {
      id: s(p?.id, 40) || `p${Date.now().toString(36)}${i}`,
      name: s(p?.name, 80),
      fr: s(p?.fr, 600), en: s(p?.en, 600),
      features: { fr: lines(p?.features?.fr), en: lines(p?.features?.en) },
      stack: lines(p?.stack).slice(0, 12),
      url, github, compact: !!p?.compact,
      video: /^(\/|https:\/\/)/.test(video) ? video : '',
      status: url ? (p?.status === 'wip' ? 'wip' : 'live') : 'soon',
      images: (Array.isArray(p?.images) ? p.images : []).map((x: unknown) => s(x, 300)).filter((x: string) => /^(\/|https:\/\/)/.test(x)).slice(0, 8)
    }
  })
}
