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
const {register,authenticate}=await import('../lib/accounts.js')
test('register and login',async()=>{
const f=form({name:'Alex',email:'alex@example.net',handle:'alex',password:'samplePass123'})
const id=await register(f)
assert.equal(await authenticate(f),id)
await assert.rejects(register(f),/already/)
f.set('password','anotherPassword')
await assert.rejects(authenticate(f),/Incorrect/)
})
