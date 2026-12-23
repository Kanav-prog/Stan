import { one, run } from './db.js'
import { token } from './password.js'
import { requireThat } from './validation.js'
export const listing = (id) =>
  one(
    'SELECT products.*,users.name,users.slug FROM products JOIN users ON users.id=products.owner WHERE products.id=? AND live=1',
    id,
  )
export function order(id, email) {
  const p = listing(id)
  requireThat(p, 'This product is unavailable.')
  const key = token()
  run(
    'INSERT INTO orders VALUES(?,?,?,?,?,?,?,?,NULL,?,NULL)',
    key,
    id,
    p.owner,
    p.title,
    p.price,
    p.file,
    p.filename,
    email,
    Date.now(),
  )
  return { ...p, key, email }
}
export function complete(key, checkout) {
  return run(
    'UPDATE orders SET paid=? WHERE id=? AND checkout IS ? AND paid IS NULL',
    Date.now(),
    key,
    checkout,
  ).changes
}
export const receipt = (id) =>
  one('SELECT * FROM orders WHERE id=? AND paid>?', id, Date.now() - 604800000)
