import {all,one} from './db.js'
const term=q=>String(q.q||'').trim().toLowerCase()
export function products(id,q){
return all('SELECT * FROM products WHERE owner=? AND instr(lower(title),?) AND (?=-1 OR live=?) ORDER BY created DESC',id,term(q),...Array(2).fill(['Draft','Live'].indexOf(q.status)))
}
