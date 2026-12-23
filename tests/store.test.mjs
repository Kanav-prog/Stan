import test,{after} from 'node:test'
import assert from 'node:assert/strict'
import {mkdtempSync,rmSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
const dir=mkdtempSync(join(tmpdir(),'sprig-'))
process.env.DATA_DIR=dir
process.env.LOCAL_DEMO='false'
delete process.env.OPENAI_API_KEY
delete process.env.STRIPE_SECRET_KEY
const {one,run}=await import('../lib/db.js')
after(()=>{globalThis.sprigDb.close();rmSync(dir,{recursive:true})})
function form(fields){
const f=new FormData()
for(const [k,v] of Object.entries(fields))f.set(k,v)
return f
}
function user(id,pro=0){
run('INSERT INTO users(id,name,slug,pro) VALUES(?,?,?,?)',id,id,id,pro)
return {id,pro}
}
