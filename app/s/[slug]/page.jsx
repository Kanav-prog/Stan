import { notFound } from 'next/navigation'
import { one, all } from '../../../lib/db'
import Brand from '../../../ui/Brand'
import Shelf from '../../../ui/Shelf'
export const dynamic = 'force-dynamic'
export default async function Page({ params }) {
  const u = one('SELECT * FROM users WHERE slug=?', (await params).slug)
  if (!u) notFound()
  const rows = all(
    'SELECT id,title,cover,price FROM products WHERE live=1 AND owner=? ORDER BY created DESC',
    u.id,
  )
  return (
    <main className="public">
      <div className="banner" />
      <section className="stack mx-auto max-w-lg text-center px-5">
        <div className="initial">{u.name[0]}</div>
        <h1>{u.name}</h1>
        <p>{u.bio}</p>
        {rows.length ? <Shelf rows={rows} /> : <p>New downloads coming soon.</p>}
        <footer>
          <Brand />
        </footer>
      </section>
    </main>
  )
}
