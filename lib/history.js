import { all, one } from './db.js'
const term = (q) =>
  String(q.q || '')
    .trim()
    .toLowerCase()
export function products(id, q) {
  return all(
    'SELECT * FROM products WHERE owner=? AND instr(lower(title),?) AND (?=-1 OR live=?) ORDER BY created DESC',
    id,
    term(q),
    ...Array(2).fill(['Draft', 'Live'].indexOf(q.status)),
  )
}
export function sales(id, q) {
  return all(
    "SELECT * FROM orders WHERE owner=? AND paid IS NOT NULL AND instr(lower(title||' '||email),?) AND (?=-1 OR (price>0)=?) ORDER BY paid DESC",
    id,
    term(q),
    ...Array(2).fill(['Free', 'Paid'].indexOf(q.status)),
  )
}
export function stats(id) {
  return one(
    'SELECT count(*) AS n,coalesce(sum(price),0) AS gross FROM orders WHERE owner=? AND paid IS NOT NULL',
    id,
  )
}
