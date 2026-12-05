import { createHmac, timingSafeEqual } from 'node:crypto'
import type { H3Event } from 'h3'

const h = (k: string, v: string) => createHmac('sha256', k).update(v).digest('hex')
const safeEq = (a: string, b: string) => a.length === b.length && timingSafeEqual(Buffer.from(a), Buffer.from(b))

export function sessionToken(e: H3Event) {
  const c = useRuntimeConfig(e)
  return h(c.adminSecret || 'dev-secret', c.adminPassword)
}
export function checkPassword(e: H3Event, pw: string) {
  const c = useRuntimeConfig(e)
  return !!c.adminPassword && safeEq(h('pw', pw), h('pw', c.adminPassword))
}
export function isAdmin(e: H3Event) {
  const c = useRuntimeConfig(e)
  return !!c.adminPassword && safeEq(getCookie(e, 'adm') || '', sessionToken(e))
}
export function requireAdmin(e: H3Event) {
  if (!isAdmin(e)) throw createError({ statusCode: 401, statusMessage: 'Unauthorized' })
}
