import Stripe from 'stripe'
import {base,demo} from './config.js'
import {requireThat} from './validation.js'
import {one,run} from './db.js'
import {complete} from './orders.js'
export function stripe(){
const key=process.env.STRIPE_SECRET_KEY
requireThat(key?.startsWith('sk_test_'),'Stripe test checkout is not configured.')
return new Stripe(key)
}
export async function buy(p){
const url='/receipt/'+p.key
if(!p.price||demo){complete(p.key,null);return url}
const s=await stripe().checkout.sessions.create({
mode:'payment',customer_email:p.email,metadata:{order:p.key},
line_items:[{quantity:1,price_data:{currency:'usd',unit_amount:p.price,product_data:{name:p.title}}}],
success_url:base+url,cancel_url:base+'/p/'+p.id})
run('UPDATE orders SET checkout=? WHERE id=?',s.id,p.key)
return s.url
}
export function fulfill(s){
const o=one('SELECT * FROM orders WHERE checkout=?',s.id)
if(o&&s.metadata?.order===o.id&&s.mode==='payment'&&s.payment_status==='paid'&&s.currency==='usd'&&s.amount_total===o.price)complete(o.id,s.id)
}
async function customer(u){
if(u.customer)return u.customer
const result=await stripe().customers.create({email:u.email,metadata:{creator:u.id}},{idempotencyKey:u.id})
run('UPDATE users SET customer=? WHERE id=?',result.id,u.id)
return result.id
}
export async function sync(id){
const subscriptions=await stripe().subscriptions.list({customer:id,status:'active',limit:100})
const active=subscriptions.data.some(s=>s.items.data.some(i=>i.price.id===process.env.STRIPE_PRO_PRICE_ID))
run('UPDATE users SET pro=? WHERE customer=?',Number(active),id)
}
