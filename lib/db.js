import {DatabaseSync} from 'node:sqlite'
import {mkdirSync} from 'node:fs'
import {root} from './config.js'
mkdirSync(root,{recursive:true})
const db=globalThis.sprigDb??=new DatabaseSync(root+'/store.sqlite')
db.exec('PRAGMA busy_timeout=5000; PRAGMA foreign_keys=ON; PRAGMA journal_mode=WAL;')
