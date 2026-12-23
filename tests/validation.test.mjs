import test from 'node:test'
import assert from 'node:assert/strict'
import { cents, email, handle, field } from '../lib/validation.js'
test('USD and free', () => {
  assert.equal(cents('0'), 0)
  assert.equal(cents('19.99'), 1999)
  for (const v of ['-2', '0.49', '1.001', 'NaN', '1e5']) assert.throws(() => cents(v))
})
test('identity normalization', () => {
  assert.equal(handle('Test_123'), 'test_123')
  assert.equal(email('A@B.org'), 'a@b.org')
  assert.throws(() => handle('../test'))
  assert.throws(() => email('bad@'))
})
test('field bounds', () => {
  const f = new FormData()
  assert.equal(field(f, 'bio', 10, 0), '')
  assert.throws(() => field(f, 'title', 10))
  f.set('title', ' abc ')
  assert.equal(field(f, 'title', 3), 'abc')
  assert.throws(() => field(f, 'title', 2))
})
import { hash, matches } from '../lib/password.js'
test('salted scrypt', async () => {
  const password = 'long enough password'
  const encoded = await hash(password)
  assert.notEqual(await hash(password), encoded)
  assert.ok(await matches(password, encoded))
  assert.ok(!(await matches('bad', encoded)))
})
