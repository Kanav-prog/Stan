import { notFound } from 'next/navigation'
import { listing } from '../../../lib/orders'
import { money } from '../../../lib/format'
import Form from '../../../ui/Form'
import { demo } from '../../../lib/config'
export const dynamic = 'force-dynamic'
export default async function Page({ params }) {
  const p = listing((await params).id)
  if (!p) notFound()
  return (
    <main className="center">
      <section className="panel stack">
        <a href={'/s/' + p.slug}>← {p.name}</a>
        <img alt="" className="w-36 rounded-2xl" src={'/cover' + p.cover + '.svg'} />
        <h1>{p.title}</h1>
        <p className="whitespace-pre-wrap">{p.description}</p>
        <small>Digital download · {p.filename}</small>
        <Form action="buy">
          <input type="hidden" name="id" value={p.id} />
          <label>
            Email
            <input name="email" type="email" required />
          </label>
          <button className="btn">
            {p.price
              ? (demo ? 'Simulate purchase · ' : 'Test checkout · ') + money(p.price)
              : 'Get free download'}
          </button>
        </Form>
      </section>
    </main>
  )
}
