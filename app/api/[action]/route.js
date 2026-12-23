import { base } from '../../../lib/config'
import { Invalid, requireThat, email, field } from '../../../lib/validation'
import { limit } from '../../../lib/rate'
export async function POST(req, { params }) {
  try {
    requireThat(req.headers.get('origin') === base, 'Open the app at ' + base)
    requireThat(Number(req.headers.get('content-length')) < 9000000, 'Upload too large.')
    const f = await req.formData()
    return Response.json(await perform((await params).action, f))
  } catch (e) {
    if (e instanceof Invalid) return Response.json({ error: e.message }, { status: 400 })
    console.error('Request failed', e.name, e.code)
    return Response.json(
      { error: 'Request failed. Check your configuration and retry.' },
      { status: 500 },
    )
  }
}
import { register, authenticate, profile } from '../../../lib/accounts'
import { login, logout, viewer } from '../../../lib/auth'
import { buy, billing } from '../../../lib/pay'
import { order } from '../../../lib/orders'
async function perform(action, f) {
  if (action === 'register' || action === 'login') {
    limit('auth:' + field(f, 'email', 254).toLowerCase(), 10)
    await login(await (action === 'login' ? authenticate : register)(f))
    return { url: '/studio' }
  }
  if (action === 'buy') {
    const address = email(field(f, 'email', 254))
    limit('buy:' + address, 25)
    return { url: await buy(order(f.get('id'), address)) }
  }
  const u = await viewer()
  requireThat(u, 'Sign in again.')
  return studio(action, f, u)
}
import { save, toggle } from '../../../lib/catalog'
async function studio(action, f, u) {
  switch (action) {
    case 'logout':
      await logout()
      return { url: '/' }
    case 'save':
      await save(f, u)
      break
    case 'toggle':
      toggle(f.get('id'), u)
      break
    case 'profile':
      profile(f, u)
      return { url: '/studio/settings?saved=1' }
    case 'billing':
      return { url: await billing(u) }
    case 'assist':
      limit('ai:' + u.id, 10)
      return assist(f)
    default:
      throw new Invalid('Unknown action')
  }
  return { url: '/studio' }
}
import { assist } from '../../../lib/assist'
