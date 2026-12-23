import Brand from '../../ui/Brand'
import Form from '../../ui/Form'
import Copy from '../../ui/Copy'
import { creator } from '../../lib/auth'
import { demo } from '../../lib/config'
import { ExternalLink, LogOut } from 'lucide-react'
export default async function Layout({ children }) {
  const u = await creator(),
    path = '/s/' + u.slug
  return (
    <main className="studio">
      <header className="wrap row">
        <Brand />
        <nav className="row">
          <a href="/studio">Products</a>
          <a href="/studio/orders">Orders</a>
          <a href="/studio/settings">Settings</a>
        </nav>
        <Form action="logout">
          <button aria-label="Log out">
            <LogOut size={19} />
          </button>
        </Form>
      </header>
      <div className="wrap stack py-8">
        <div className="row flex-wrap">
          <b>
            {u.name} · {u.pro ? 'Pro' : 'Free'}
          </b>
          <div className="row">
            <a className="row" href={path}>
              View store <ExternalLink size={15} />
            </a>
            <Copy path={path} />
          </div>
        </div>
        {demo && (
          <small className="notice">
            Local demo · Payments and subscription changes are simulated.
          </small>
        )}
        {children}
      </div>
    </main>
  )
}
