export default defineEventHandler(async (e) => {
  requireAdmin(e)
  const list = sanitize(await readBody(e))
  await useStorage('data').setItem('projects', list)
  return list
})
