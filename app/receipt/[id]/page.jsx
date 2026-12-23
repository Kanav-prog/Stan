import { one } from '../../../lib/db'
import { receipt } from '../../../lib/orders'
import { stripe, fulfill } from '../../../lib/pay'
import Brand from '../../../ui/Brand'
export const dynamic = 'force-dynamic'
export default async function Page({ params }) {
  const { id } = await params
  const row = one('SELECT paid,checkout FROM orders WHERE id=?', id)
  if (row?.checkout && !row.paid) {
    try {
      fulfill(await stripe().checkout.sessions.retrieve(row.checkout))
    } catch {}
  }
  const o = receipt(id)
  return (
    <main className="center">
      <section className="panel stack">
        <Brand />
        {o ? (
          <>
            <h1>Your download is ready</h1>
            <p>{o.title}</p>
            <a className="btn" href={'/download/' + id}>
              Download file
            </a>
            <small>Bookmark this private page. Access expires seven days after checkout.</small>
          </>
        ) : row?.checkout && !row.paid ? (
          <>
            <p>Waiting for payment confirmation.</p>
            <a href={'/receipt/' + id}>Check again</a>
          </>
        ) : (
          <p>Link unavailable or expired.</p>
        )}
      </section>
    </main>
  )
}
