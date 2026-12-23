import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'
import { one, run } from './db.js'
import { digest, token } from './password.js'
import { base } from './config.js'
export async function viewer() {
  const key = (await cookies()).get('sprig')?.value
  return (
    key &&
    one(
      'SELECT users.* FROM users JOIN sessions ON users.id=sessions.owner WHERE token=? AND expires>?',
      digest(key),
      Date.now(),
    )
  )
}
export async function creator() {
  const u = await viewer()
  if (!u) redirect('/login')
  return u
}
export async function logout() {
  const jar = await cookies()
  run(
    'DELETE FROM sessions WHERE token=? OR expires<=?',
    digest(jar.get('sprig')?.value || ''),
    Date.now(),
  )
  jar.delete('sprig')
}
export async function login(id) {
  await logout()
  const key = token(),
    maxAge = 604800
  run('INSERT INTO sessions VALUES(?,?,?)', digest(key), id, Date.now() + maxAge * 1000)
  ;(await cookies()).set('sprig', key, {
    httpOnly: true,
    secure: base.startsWith('https:'),
    sameSite: 'lax',
    path: '/',
    maxAge,
  })
}
