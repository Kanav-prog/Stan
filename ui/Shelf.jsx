import { ArrowUpRight } from 'lucide-react'
import { money } from '../lib/format'
export default function Shelf({ rows }) {
  return (
    <div className="shelf">
      {rows.map((p) => (
        <a className="item" href={p.id ? '/p/' + p.id : '#example'} key={p.id || p.title}>
          <img className="thumb" alt="" src={'/cover' + p.cover + '.svg'} />
          <div className="grow">
            <b>{p.title}</b>
            <p>{money(p.price)}</p>
          </div>
          <ArrowUpRight size={18} />
        </a>
      ))}
    </div>
  )
}
