import {one,run,transaction} from './db.js'
import {field,cents,requireThat} from './validation.js'
import {token} from './password.js'
import {root} from './config.js'
import {writeFileSync,unlinkSync} from 'node:fs'
export const owned=(id,u)=>one('SELECT * FROM products WHERE id=? AND owner=?',id,u.id)
export function quota(u,id){
const count=one('SELECT count(*) AS n FROM products WHERE owner=? AND live=1 AND id<>?',u.id,id).n
requireThat(u.pro||count<3,'Free stores can publish three products. Unpublish one or upgrade to Pro.')
}
export function toggle(id,u){
transaction(()=>{
const p=owned(id,u)
requireThat(p,'Product unavailable.')
if(!p.live)quota(u,id)
run('UPDATE products SET live=? WHERE id=?',1-p.live,id)
})
}
