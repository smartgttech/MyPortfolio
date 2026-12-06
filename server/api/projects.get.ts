export default defineEventHandler((e) => (getQuery(e).seed ? SEED : getProjects()))
