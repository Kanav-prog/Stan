import Shelf from './Shelf'
import {BadgeCheck,DollarSign,ArrowUpRight,ShoppingBag} from 'lucide-react'
const rows=[{title:'Golden Hour Presets',cover:0,price:2900},{title:'The Creator Playbook',cover:1,price:4900},{title:'Content Planner',cover:2,price:1500}]
function Phone(){return <div className="phone"><div className="banner"/><img className="avatar" src="/maya.svg" alt=""/>
<h3>Maya Chen <BadgeCheck size={20} color="white" fill="#328760"/></h3>
<p>Photographer & digital creator</p><Shelf rows={rows}/></div>}
function Income(){return <div className="float income"><div className="row"><small>Total earnings</small><ArrowUpRight size={18}/></div><strong>$4,280</strong>
<svg viewBox="0 0 150 44" fill="none" aria-hidden="true"><defs><linearGradient id="fade" x1="0" x2="0" y1="0" y2="1"><stop stopColor="#9cea77"/><stop offset="1" stopColor="#fff"/></linearGradient></defs>
<path fill="url(#fade)" d="M2 38L23 28L39 32L63 17L80 24L103 10L121 15L147 3V44H2Z"/><path stroke="#278656" strokeWidth="3" strokeLinejoin="round" d="M2 38L23 28L39 32L63 17L80 24L103 10L121 15L147 3"/></svg></div>}
