import { DatabaseSync } from 'node:sqlite'
import { mkdirSync } from 'node:fs'
import { root } from './config.js'
mkdirSync(root, { recursive: true })
const db = (globalThis.sprigDb ??= new DatabaseSync(root + '/store.sqlite'))
db.exec('PRAGMA busy_timeout=5000; PRAGMA foreign_keys=ON; PRAGMA journal_mode=WAL;')
db.exec(`CREATE TABLE IF NOT EXISTS users(
id TEXT PRIMARY KEY,email TEXT UNIQUE,password TEXT,slug TEXT UNIQUE,name TEXT,bio TEXT DEFAULT '',customer TEXT UNIQUE,pro INTEGER DEFAULT 0)`)
db.exec(
  'CREATE TABLE IF NOT EXISTS sessions(token TEXT PRIMARY KEY,owner TEXT REFERENCES users(id),expires INTEGER)',
)
db.exec(`CREATE TABLE IF NOT EXISTS products(
id TEXT PRIMARY KEY,owner TEXT REFERENCES users(id),title TEXT,description TEXT,price INTEGER CHECK(price>=0),cover INTEGER,file TEXT,filename TEXT,live INTEGER,created INTEGER)`)
db.exec(`CREATE TABLE IF NOT EXISTS orders(
id TEXT PRIMARY KEY,product TEXT REFERENCES products(id),owner TEXT REFERENCES users(id),title TEXT,price INTEGER,file TEXT,filename TEXT,email TEXT,paid INTEGER,created INTEGER,checkout TEXT UNIQUE)`)
db.exec('CREATE INDEX IF NOT EXISTS inventory ON products(owner,created DESC)')
db.exec('CREATE INDEX IF NOT EXISTS receipts ON orders(owner,paid DESC)')
export const one = (sql, ...args) => db.prepare(sql).get(...args)
export const all = (sql, ...args) => db.prepare(sql).all(...args)
export const run = (sql, ...args) => db.prepare(sql).run(...args)
export function transaction(fn) {
  db.exec('BEGIN IMMEDIATE')
  try {
    const result = fn()
    db.exec('COMMIT')
    return result
  } catch (e) {
    db.exec('ROLLBACK')
    throw e
  }
}
