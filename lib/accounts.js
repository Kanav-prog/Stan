import {field,email,handle,requireThat} from './validation.js'
import {hash,matches,token} from './password.js'
import {run,one} from './db.js'
export function credentials(f){
const address=email(field(f,'email',254)),password=f.get('password')
requireThat(typeof password==='string'&&password.length>=10&&password.length<=128,'Use a password with 10–128 characters.')
return {address,password}
}
