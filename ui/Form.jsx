'use client'
import { useState, useEffect } from 'react'
export default function Form({ action, children, className = 'stack' }) {
  const [ready, enable] = useState(false)
  useEffect(() => enable(true), [])
  const [busy, set] = useState(false),
    [error, fail] = useState('')
  return (
    <form
      method="post"
      encType="multipart/form-data"
      action={'/api/' + action}
      className={className}
      onSubmit={async (e) => {
        e.preventDefault()
        if (busy) return
        const body = new FormData(e.currentTarget, e.nativeEvent.submitter)
        set(true)
        fail('')
        try {
          const r = await fetch('/api/' + action, { method: 'POST', body })
          const data = await r.json()
          if (data.error) throw Error(data.error)
          window.location.assign(data.url)
        } catch (err) {
          fail(err.message)
          set(false)
        }
      }}
    >
      <fieldset disabled={!ready || busy} className="contents">
        {children}
      </fieldset>
      {busy && <small role="status">Working…</small>}
      {error && (
        <small className="error" role="alert">
          {error}
        </small>
      )}
    </form>
  )
}
