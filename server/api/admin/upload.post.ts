export default defineEventHandler(async (e) => {
  requireAdmin(e)
  const { data } = await readBody(e)
  if (typeof data !== 'string' || !/^data:image\/(webp|jpeg|png);base64,[A-Za-z0-9+/=]+$/.test(data) || data.length > 900_000)
    throw createError({ statusCode: 400, statusMessage: 'Image invalide ou trop lourde' })
  const id = Date.now().toString(36) + Math.random().toString(36).slice(2, 7)
  await useStorage('data').setItem(`img:${id}`, data)
  return { url: `/img/u/${id}` }
})
