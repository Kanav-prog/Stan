import test, { after } from 'node:test'
import assert from 'node:assert/strict'
import { mkdtempSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
const dir = mkdtempSync(join(tmpdir(), 'sprig-'))
process.env.DATA_DIR = dir
process.env.LOCAL_DEMO = 'false'
delete process.env.OPENAI_API_KEY
delete process.env.STRIPE_SECRET_KEY
const { one, run } = await import('../lib/db.js')
after(() => {
  globalThis.sprigDb.close()
  rmSync(dir, { recursive: true })
})
function form(fields) {
  const f = new FormData()
  for (const [k, v] of Object.entries(fields)) f.set(k, v)
  return f
}
function user(id, pro = 0) {
  run('INSERT INTO users(id,name,slug,pro) VALUES(?,?,?,?)', id, id, id, pro)
  return { id, pro }
}
const { register, authenticate } = await import('../lib/accounts.js')
test('register and login', async () => {
  const f = form({
    name: 'Alex',
    email: 'alex@example.net',
    handle: 'alex',
    password: 'samplePass123',
  })
  const id = await register(f)
  assert.equal(await authenticate(f), id)
  await assert.rejects(register(f), /already/)
  f.set('password', 'anotherPassword')
  await assert.rejects(authenticate(f), /Incorrect/)
})
const { save, owned, filename, toggle } = await import('../lib/catalog.js')
test('upload limits', () => {
  assert.throws(() => filename({ name: 'photo.png', size: 8388609 }))
  assert.throws(() => filename({ name: 'app.exe', size: 1 }))
  assert.equal(filename({ name: 'a/b.pdf', size: 2 }), 'a_b.pdf')
})
const { order, listing, complete, receipt } = await import('../lib/orders.js')
const { products, sales, stats } = await import('../lib/history.js')
async function create(u, extra = {}) {
  await save(
    form({
      title: 'Paper',
      description: 'Sheets',
      price: '10',
      cover: 0,
      file: new File(['original'], 'test.txt'),
      state: 'live',
      ...extra,
    }),
    u,
  )
  return products(u.id, {})[0].id
}
test('drafts stay private', async () => {
  const u = user('draft'),
    id = await create(u, { state: 'draft' })
  assert.equal(listing(id), undefined)
  assert.throws(() => order(id, 'x@y.net'))
  assert.throws(() => toggle(id, user('other')))
  toggle(id, u)
  assert.equal(listing(id).title, 'Paper')
})
test('free plan quota', async () => {
  const u = user('free')
  for (let i = 0; i < 3; i++) await create(u)
  await assert.rejects(create(u), /three/)
  assert.equal(products(u.id, {}).length, 3)
  await create({ ...u, pro: 1 })
  assert.equal(products(u.id, {}).length, 4)
})
test('inventory filters', async () => {
  const u = user('filter')
  await create(u)
  await create(u, { state: 'draft', title: 'Book' })
  assert.equal(products(u.id, { q: 'PAP', status: 'Live' }).length, 1)
  assert.equal(products(u.id, { q: 'Book', status: 'Live' }).length, 0)
  assert.equal(products(u.id, { status: 'Draft' }).length, 1)
})
test('orders snapshot file and price', async () => {
  const u = user('snapshot'),
    id = await create(u)
  const p = order(id, 'test@example.org')
  await create(u, { id, price: '99' })
  complete(p.key, null)
  assert.notEqual(receipt(p.key).file, owned(id, u).file)
  assert.equal(receipt(p.key).price, 1000)
})
test('paid gate and expiry', async () => {
  const u = user('expiry'),
    id = await create(u)
  const p = order(id, 'test@example.org')
  assert.equal(receipt(p.key), undefined)
  assert.equal(complete(p.key, null), 1)
  assert.equal(complete(p.key, null), 0)
  run('UPDATE orders SET paid=1 WHERE id=?', p.key)
  assert.equal(receipt(p.key), undefined)
})
const { fulfill, buy, stripe } = await import('../lib/pay.js')
test('checkout binding', async () => {
  const u = user('stripe'),
    id = await create(u)
  const p = order(id, 'test@example.org')
  run("UPDATE orders SET checkout='cs_test' WHERE id=?", p.key)
  const s = {
    id: 'cs_test',
    mode: 'payment',
    payment_status: 'paid',
    currency: 'usd',
    metadata: { order: p.key },
    amount_total: 1000,
  }
  for (const bad of [
    { currency: 'eur' },
    { payment_status: 'unpaid' },
    { amount_total: 1 },
    { metadata: {} },
    { id: 'wrong' },
  ]) {
    fulfill({ ...s, ...bad })
    assert.equal(receipt(p.key), undefined)
  }
  fulfill(s)
  assert.ok(receipt(p.key))
})
test('reject live credentials', () => {
  process.env.STRIPE_SECRET_KEY = 'sk_live_invalid'
  assert.throws(stripe, /test/)
  delete process.env.STRIPE_SECRET_KEY
})
test('free checkout', async () => {
  const u = user('gift'),
    id = await create(u, { price: 0 })
  const p = order(id, 'test@example.org')
  assert.equal(await buy(p), '/receipt/' + p.key)
  assert.ok(receipt(p.key))
})
test('order history', async () => {
  const u = user('history'),
    id = await create(u)
  const p = order(id, 'buyer@example.org')
  order(id, 'other@example.org')
  complete(p.key, null)
  assert.equal(stats(u.id).gross, 1000)
  assert.equal(sales(u.id, { q: 'buyer', status: 'Paid' }).length, 1)
  assert.equal(sales(u.id, { status: 'Free' }).length, 0)
  assert.equal(sales(u.id, { q: 'other' }).length, 0)
})
const { assist } = await import('../lib/assist.js')
test('local starter', async () => {
  const output = await assist(form({ title: 'Guide' }))
  assert.equal(output.source, 'Local template')
  assert.match(output.copy, /Guide/)
})
test('AI draft', async (t) => {
  process.env.OPENAI_API_KEY = 'mock'
  t.mock.method(globalThis, 'fetch', async () =>
    Response.json({ output: [{ content: [{ type: 'output_text', text: 'A short draft' }] }] }),
  )
  const result = await assist(form({ title: 'Product' }))
  assert.equal(result.copy, 'A short draft')
  delete process.env.OPENAI_API_KEY
})
const { limit } = await import('../lib/rate.js')
test('rate limits', () => {
  limit('a', 1)
  assert.throws(() => limit('a', 1))
  limit('b', 1)
})
