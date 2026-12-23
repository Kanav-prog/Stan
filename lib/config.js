import path from 'node:path'
export const root = path.resolve(process.env.DATA_DIR || 'data')
export const base = new URL(process.env.APP_URL || 'http://localhost:3000').origin
export const demo =
  process.env.LOCAL_DEMO === 'true' && ['localhost', '127.0.0.1'].includes(new URL(base).hostname)
