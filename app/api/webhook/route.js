import { stripe, sync, fulfill } from '../../../lib/pay'
export async function POST(req) {
  let event
  try {
    event = stripe().webhooks.constructEvent(
      await req.text(),
      req.headers.get('stripe-signature'),
      process.env.STRIPE_WEBHOOK_SECRET,
    )
  } catch {
    return new Response('Invalid signature', { status: 400 })
  }
  if (event.livemode) return new Response('Test mode only', { status: 400 })
  const obj = event.data.object
  if (event.type.startsWith('customer.subscription.')) await sync(obj.customer)
  if (
    ['checkout.session.completed', 'checkout.session.async_payment_succeeded'].includes(event.type)
  )
    fulfill(obj)
  return Response.json({ received: true })
}
