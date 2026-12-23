export class Invalid extends Error{}
export function requireThat(ok,message){if(!ok)throw new Invalid(message)}
export function field(form,key,max,min=1){
const value=String(form.get(key)??'').trim()
requireThat(value.length>=min&&value.length<=max,'Check '+key+' ('+min+'–'+max+' characters).')
return value
}
