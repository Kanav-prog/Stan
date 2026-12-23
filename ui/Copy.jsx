'use client'
import { useState } from 'react'
import { Link2 } from 'lucide-react'
export default function Copy({ path }) {
  const [done, set] = useState(false)
  return (
    <button
      className="secondary"
      onClick={async () => {
        const url = new URL(path, location.origin).href
        try {
          await navigator.clipboard.writeText(url)
          set(true)
          setTimeout(() => set(false), 2000)
        } catch {
          prompt('Copy your store link', url)
        }
      }}
    >
      <Link2 size={17} />
      {done ? 'Copied!' : 'Copy link'}
    </button>
  )
}
