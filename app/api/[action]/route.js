import {base} from '../../../lib/config'
import {Invalid,requireThat,email,field} from '../../../lib/validation'
import {limit} from '../../../lib/rate'
export async function POST(req,{params}){
try{
requireThat(req.headers.get('origin')===base,'Open the app at '+base)
requireThat(Number(req.headers.get('content-length'))<9000000,'Upload too large.')
const f=await req.formData()
return Response.json(await perform((await params).action,f))
}catch(e){
if(e instanceof Invalid)return Response.json({error:e.message},{status:400})
console.error('Request failed',e.name,e.code)
return Response.json({error:'Request failed. Check your configuration and retry.'},{status:500})
}
}
