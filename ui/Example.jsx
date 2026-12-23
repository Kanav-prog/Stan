import Shelf from './Shelf'
import {BadgeCheck,DollarSign,ArrowUpRight,ShoppingBag} from 'lucide-react'
const rows=[{title:'Golden Hour Presets',cover:0,price:2900},{title:'The Creator Playbook',cover:1,price:4900},{title:'Content Planner',cover:2,price:1500}]
function Phone(){return <div className="phone"><div className="banner"/><img className="avatar" src="/maya.svg" alt=""/>
<h3>Maya Chen <BadgeCheck size={20} color="white" fill="#328760"/></h3>
<p>Photographer & digital creator</p><Shelf rows={rows}/></div>}
