import { field, email, handle, requireThat } from './validation.js'
import { hash, matches, token } from './password.js'
import { run, one } from './db.js'
export function credentials(f) {
  const address = email(field(f, 'email', 254)),
    password = f.get('password')
  requireThat(
    typeof password === 'string' && password.length >= 10 && password.length <= 128,
    'Use a password with 10–128 characters.',
  )
  return { address, password }
}
export async function register(f) {
  const { address, password } = credentials(f),
    id = token()
  const slug = handle(field(f, 'handle', 30)),
    name = field(f, 'name', 60)
  const result = run(
    'INSERT OR IGNORE INTO users(id,email,password,slug,name) VALUES(?,?,?,?,?)',
    id,
    address,
    await hash(password),
    slug,
    name,
  )
  requireThat(result.changes, 'Email or handle already in use.')
  return id
}
export async function authenticate(f) {
  const { address, password } = credentials(f)
  const user = one('SELECT * FROM users WHERE email=?', address)
  requireThat(user && (await matches(password, user.password)), 'Incorrect email or password.')
  return user.id
}
export function profile(f, u) {
  run(
    'UPDATE users SET name=?,bio=? WHERE id=?',
    field(f, 'name', 60),
    field(f, 'bio', 180, 0),
    u.id,
  )
}
