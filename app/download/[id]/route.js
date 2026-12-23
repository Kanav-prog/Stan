import { receipt } from '../../../lib/orders'
import { root } from '../../../lib/config'
import { readFileSync } from 'node:fs'
export async function GET(request, { params }) {
  const o = receipt((await params).id)
  if (!o) return new Response('Unavailable or expired', { status: 404 })
  return new Response(readFileSync(root + '/' + o.file), {
    headers: {
      'Content-Type': 'application/octet-stream',
      'Content-Disposition': 'attachment; filename="' + o.filename + '"',
      'Cache-Control': 'private, no-store',
      'X-Content-Type-Options': 'nosniff',
    },
  })
}
