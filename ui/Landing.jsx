import Brand from './Brand'
import {ArrowRight,Check,FileUp,Link2,Wallet} from 'lucide-react'
import Example from './Example'
export function Header({logged}){return <header className="wrap row"><Brand/><nav className="row"><a href="#how">How it works</a><a href="#example">Example store</a><a href="#pricing">Pricing</a></nav><div className="row">{!logged&&<a href="/login">Log in</a>}<a className="btn" href={logged?'/studio':'/register'}>{logged?'My dashboard':'Get started'}<ArrowRight size={17}/></a></div></header>}
