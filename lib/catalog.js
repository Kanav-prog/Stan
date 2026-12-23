import { one, run, transaction } from './db.js'
import { field, cents, requireThat } from './validation.js'
import { token } from './password.js'
import { root } from './config.js'
import { writeFileSync, unlinkSync } from 'node:fs'
export const owned = (id, u) => one('SELECT * FROM products WHERE id=? AND owner=?', id, u.id)
export function quota(u, id) {
  const count = one(
    'SELECT count(*) AS n FROM products WHERE owner=? AND live=1 AND id<>?',
    u.id,
    id,
  ).n
  requireThat(
    u.pro || count < 3,
    'Free stores can publish three products. Unpublish one or upgrade to Pro.',
  )
}
export function toggle(id, u) {
  transaction(() => {
    const p = owned(id, u)
    requireThat(p, 'Product unavailable.')
    if (!p.live) quota(u, id)
    run('UPDATE products SET live=? WHERE id=?', 1 - p.live, id)
  })
}
export function details(f) {
  const cover = Number(field(f, 'cover', 1))
  requireThat(Number.isInteger(cover) && cover >= 0 && cover < 4, 'Choose a cover.')
  return [field(f, 'title', 80), field(f, 'description', 1600), cents(field(f, 'price', 8)), cover]
}
export function filename(file) {
  requireThat(file?.size > 0 && file.size <= 8 * 1024 * 1024, 'Select a file up to 8 MB.')
  requireThat(
    /\.(pdf|zip|png|jpg|mp3|txt|csv)$/i.test(file.name),
    'Use PDF, ZIP, PNG, JPG, MP3, TXT or CSV.',
  )
  return file.name.replace(/[^a-zA-Z0-9._ -]/g, '_').slice(-120)
}
export async function save(f, u) {
  const id = f.get('id') || token(),
    old = owned(id, u)
  requireThat(!f.get('id') || old, 'Product unavailable.')
  const data = details(f),
    live = Number(f.get('state') === 'live')
  const upload = f.get('file'),
    replace = !!upload?.size || !old
  const name = replace ? filename(upload) : old.filename,
    key = replace ? token() : old.file
  if (replace)
    writeFileSync(root + '/' + key, Buffer.from(await upload.arrayBuffer()), { flag: 'wx' })
  try {
    transaction(() => {
      if (live) quota(u, id)
      if (old)
        run(
          'UPDATE products SET title=?,description=?,price=?,cover=?,file=?,filename=?,live=? WHERE id=? AND owner=?',
          ...data,
          key,
          name,
          live,
          id,
          u.id,
        )
      else
        run(
          'INSERT INTO products VALUES(?,?,?,?,?,?,?,?,?,?)',
          id,
          u.id,
          ...data,
          key,
          name,
          live,
          Date.now(),
        )
    })
  } catch (e) {
    if (replace) unlinkSync(root + '/' + key)
    throw e
  }
}
