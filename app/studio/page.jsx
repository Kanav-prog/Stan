import { creator } from '../../lib/auth'
import { products } from '../../lib/history'
import { money } from '../../lib/format'
import Form from '../../ui/Form'
import Search from '../../ui/Search'
import Empty from '../../ui/Empty'
export default async function Page({ searchParams }) {
  const u = await creator(),
    q = await searchParams,
    rows = products(u.id, q)
  return (
    <>
      <div className="row">
        <h1>Products</h1>
        <a className="btn" href="/studio/edit">
          + Add product
        </a>
      </div>
      <Search query={q} />
      {!rows.length && <Empty query={q} />}
      {rows.map((p) => (
        <div className="panel row flex-wrap" key={p.id}>
          <img className="thumb" src={'/cover' + p.cover + '.svg'} alt="" />
          <div className="grow">
            <a className="font-bold" href={'/studio/edit?id=' + p.id}>
              {p.title}
            </a>
            <p>
              {money(p.price)} · {p.live ? 'Live' : 'Draft'}
            </p>
          </div>
          <a href={'/studio/edit?id=' + p.id}>Edit</a>
          <Form action="toggle">
            <input type="hidden" name="id" value={p.id} />
            <button className="secondary">{p.live ? 'Unpublish' : 'Publish'}</button>
          </Form>
        </div>
      ))}
    </>
  )
}
