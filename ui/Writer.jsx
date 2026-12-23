'use client'
import { useState } from 'react'
import { Sparkles } from 'lucide-react'
export default function Writer({ initial = '', ai }) {
  const [text, set] = useState(initial),
    [before, save] = useState(null),
    [info, status] = useState(''),
    [busy, wait] = useState(false)
  async function write(e) {
    const f = new FormData(e.currentTarget.form)
    f.delete('file')
    wait(true)
    try {
      const r = await fetch('/api/assist', { method: 'POST', body: f })
      const d = await r.json()
      if (d.error) return status(d.error)
      save(text)
      set(d.copy)
      status(d.source)
    } catch {
      status('Unable to draft. Please retry.')
    } finally {
      wait(false)
    }
  }
  return (
    <div>
      <div className="row">
        <label htmlFor="desc">Description</label>
        <button type="button" className="row text-sm" onClick={write} disabled={busy}>
          <Sparkles size={16} />
          {busy ? 'Writing…' : ai ? 'Draft with AI' : 'Use template'}
        </button>
      </div>
      <textarea
        id="desc"
        rows={5}
        name="description"
        maxLength={1600}
        required
        value={text}
        readOnly={busy}
        onChange={(e) => set(e.target.value)}
        placeholder="Add product notes or describe who this is for."
      />
      <small aria-live="polite">
        {info}{' '}
        {before !== null && (
          <button
            type="button"
            onClick={() => {
              set(before)
              save(null)
              status('')
            }}
          >
            Undo
          </button>
        )}
      </small>
    </div>
  )
}
