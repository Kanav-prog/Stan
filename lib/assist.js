import {field} from './validation.js'
export async function assist(f){
const title=field(f,'title',80),notes=field(f,'description',1600,0)
const local={copy:(title+' is a digital download for '+(notes||'creators ready to start their next project')+'.\n\nGet instant access after checkout and work at your own pace.').slice(0,1600),source:'Local template'}
if(!process.env.OPENAI_API_KEY)return local
return generate(title,notes).catch(()=>local)
}
