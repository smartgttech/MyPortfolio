export default defineEventHandler((e) => { requireAdmin(e); return { ok: true } })
