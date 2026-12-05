export default defineEventHandler(async (e) => {
  const id = getRouterParam(e, 'id') || ''
  const d = /^[a-z0-9]+$/.test(id) ? await useStorage('data').getItem<string>(`img:${id}`) : null
  const m = typeof d === 'string' ? d.match(/^data:(image\/\w+);base64,(.+)$/) : null
  if (!m) throw createError({ statusCode: 404 })
  setHeader(e, 'content-type', m[1]); setHeader(e, 'cache-control', 'public, max-age=31536000, immutable')
  return Buffer.from(m[2], 'base64')
})
