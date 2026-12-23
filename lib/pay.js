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
