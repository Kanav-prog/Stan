import {one,run,transaction} from './db.js'
import {field,cents,requireThat} from './validation.js'
import {token} from './password.js'
import {root} from './config.js'
import {writeFileSync,unlinkSync} from 'node:fs'
export const owned=(id,u)=>one('SELECT * FROM products WHERE id=? AND owner=?',id,u.id)
