import path from 'node:path'
export const root=path.resolve(process.env.DATA_DIR||'data')
export const base=new URL(process.env.APP_URL||'http://localhost:3000').origin
