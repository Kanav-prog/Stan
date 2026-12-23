import { creator } from '../../../lib/auth'
import { owned } from '../../../lib/catalog'
import { notFound } from 'next/navigation'
import Form from '../../../ui/Form'
import Writer from '../../../ui/Writer'
import Covers from '../../../ui/Covers'
export default async function Page({ searchParams }) {
  const u = await creator(),
    { id } = await searchParams
  const p = id ? owned(String(id), u) : {}
  if (!p) notFound()
  return (
    <section className="panel stack">
      <h1>{id ? 'Edit product' : 'New product'}</h1>
      <Form action="save">
        {id && <input name="id" type="hidden" value={id} />}
        <label>
          Product title
          <input name="title" defaultValue={p.title} required maxLength={80} />
        </label>
        <Writer initial={p.description} ai={!!process.env.OPENAI_API_KEY} />
        <label>
          Price in USD · 0 for free
          <input
            name="price"
            type="number"
            step=".01"
            min="0"
            max="99999.99"
            required
            defaultValue={(p.price || 0) / 100}
          />
        </label>
        <Covers selected={p.cover} />
        <label>
          {id ? 'Replace ' + p.filename : 'Digital file'} · up to 8 MB
          <input
            name="file"
            type="file"
            accept=".pdf,.zip,.png,.jpg,.mp3,.txt,.csv"
            required={!id}
          />
        </label>
        <div className="row flex-wrap">
          <button className="btn" name="state" value="live">
            {p.live ? 'Save live changes' : 'Publish product'}
          </button>
          <button className="secondary" name="state" value="draft">
            Save as draft
          </button>
        </div>
      </Form>
    </section>
  )
}
