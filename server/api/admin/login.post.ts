export default defineEventHandler(async (e) => {
  const { password } = await readBody(e)
  if (!checkPassword(e, String(password || ''))) throw createError({ statusCode: 401, statusMessage: 'Mot de passe incorrect' })
  setCookie(e, 'adm', sessionToken(e), { httpOnly: true, sameSite: 'lax', secure: !import.meta.dev, path: '/', maxAge: 60 * 60 * 24 * 7 })
  return { ok: true }
})
