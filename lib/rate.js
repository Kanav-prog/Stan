import { run, one } from './db.js'
import { requireThat } from './validation.js'
run('CREATE TABLE IF NOT EXISTS limits (bucket TEXT PRIMARY KEY,n INTEGER,until INTEGER)')
export function limit(key, max) {
  const now = Date.now()
  run('DELETE FROM limits WHERE until<?', now)
  const { n } = one(
    'INSERT INTO limits VALUES(?,1,?) ON CONFLICT(bucket) DO UPDATE SET n=n+1 RETURNING n',
    key,
    now + 600000,
  )
  requireThat(n <= max, 'Too many attempts. Try again in ten minutes.')
}
