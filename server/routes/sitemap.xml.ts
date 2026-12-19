import { SEED } from '../utils/seed'
import { getProjects } from '../utils/projects'

const staticRoutes = [
  '/',
  '/a-propos',
  '/expertise',
  '/parcours',
  '/projects',
  '/contact'
]

export default defineEventHandler(async (event) => {
  const config = useRuntimeConfig(event)
  const requestUrl = getRequestURL(event)
  const baseUrl = String(config.public.siteUrl || requestUrl.origin).replace(/\/$/, '')

  let projects: Array<{ id?: string }> = SEED
  try {
    const stored = await getProjects()
    if (Array.isArray(stored) && stored.length) {
      const ids = new Set(stored.map((project: any) => project.id))
      projects = [...stored, ...SEED.filter((project: any) => !ids.has(project.id))]
    }
  } catch {
    projects = SEED
  }

  const urls = [...staticRoutes, ...projects.map((project) => `/projects/${encodeURIComponent(project.id || '')}`)]
  const uniqueUrls = [...new Set(urls)].filter((path) => path !== '/projects/')
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n` +
    `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">` +
    uniqueUrls.map((path) => `<url><loc>${escapeXml(`${baseUrl}${path}`)}</loc></url>`).join('') +
    `</urlset>`

  setHeader(event, 'content-type', 'application/xml; charset=utf-8')
  setHeader(event, 'cache-control', 'public, max-age=3600, s-maxage=3600')
  return xml
})

function escapeXml(value: string) {
  return value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&apos;')
}
