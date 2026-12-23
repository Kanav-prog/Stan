import {randomBytes,scrypt,timingSafeEqual,createHash} from 'node:crypto'
import {promisify} from 'node:util'
export async function hash(password,salt=randomBytes(16).toString('hex')){
const key=await promisify(scrypt)(password,salt,64,{N:131072,maxmem:256*1024*1024})
return salt+':'+key.toString('hex')
}
