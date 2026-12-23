import Brand from './Brand'
import {ArrowRight,Check,FileUp,Link2,Wallet} from 'lucide-react'
import Example from './Example'
export function Header({logged}){return <header className="wrap row"><Brand/><nav className="row"><a href="#how">How it works</a><a href="#example">Example store</a><a href="#pricing">Pricing</a></nav><div className="row">{!logged&&<a href="/login">Log in</a>}<a className="btn" href={logged?'/studio':'/register'}>{logged?'My dashboard':'Get started'}<ArrowRight size={17}/></a></div></header>}
export function Hero(){return <section className="hero wrap"><div className="pitch">
<div className="tag"><span/> Built for digital creators</div>
<h1>Turn your<br/>content into<br/><em>income.<svg viewBox="0 0 310 25" preserveAspectRatio="none"><path d="M4 19Q122 -5 305 11Q163 7 6 24Z" fill="#8ac755"/></svg></em></h1>
<p>Sell digital products from one beautiful link in your bio. Set up your store in minutes and start earning.</p>
<div className="actions"><a className="btn" href="/register">Start for free <ArrowRight size={20}/></a><a className="under" href="#example">See an example</a></div>
<small><Check size={16}/> No credit card required</small></div><Example/></section>}
