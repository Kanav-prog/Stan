import { creator } from '../../../lib/auth'
import { sales, stats } from '../../../lib/history'
import { money } from '../../../lib/format'
import Search from '../../../ui/Search'
import Empty from '../../../ui/Empty'
export default async function Page({ searchParams }) {
  const u = await creator(),
    q = await searchParams,
    rows = sales(u.id, q),
    total = stats(u.id)
  return (
    <>
      <h1>Orders</h1>
      <p>
        {total.n} completed · {total.gross ? money(total.gross) : '$0'} gross sales
      </p>
      <Search query={q} orders />
      {!rows.length && <Empty sales query={q} />}
      {rows.map((o) => (
        <div className="panel row flex-wrap" key={o.id}>
          <div>
            <b>{o.title}</b>
            <p>{o.email}</p>
          </div>
          <span>
            {new Date(o.paid).toISOString().slice(0, 10)} · {money(o.price)}
          </span>
        </div>
      ))}
    </>
  )
}
