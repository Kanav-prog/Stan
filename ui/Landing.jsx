import Brand from './Brand'
import { ArrowRight, Check, FileUp, Link2, Wallet } from 'lucide-react'
import Example from './Example'
export function Header({ logged }) {
  return (
    <header className="wrap row">
      <Brand />
      <nav className="row">
        <a href="#how">How it works</a>
        <a href="#example">Example store</a>
        <a href="#pricing">Pricing</a>
      </nav>
      <div className="row">
        {!logged && <a href="/login">Log in</a>}
        <a className="btn" href={logged ? '/studio' : '/register'}>
          {logged ? 'My dashboard' : 'Get started'}
          <ArrowRight size={17} />
        </a>
      </div>
    </header>
  )
}
export function Hero() {
  return (
    <section className="hero wrap">
      <div className="pitch">
        <div className="tag">
          <span /> Built for digital creators
        </div>
        <h1>
          Turn your
          <br />
          content into
          <br />
          <em>
            income.
            <svg viewBox="0 0 310 25" preserveAspectRatio="none">
              <path d="M4 19Q122 -5 305 11Q163 7 6 24Z" fill="#8ac755" />
            </svg>
          </em>
        </h1>
        <p>
          Sell digital products from one beautiful link in your bio. Set up your store in minutes
          and start earning.
        </p>
        <div className="actions">
          <a className="btn" href="/register">
            Start for free <ArrowRight size={20} />
          </a>
          <a className="under" href="#example">
            See an example
          </a>
        </div>
        <small>
          <Check size={16} /> No credit card required
        </small>
      </div>
      <Example />
    </section>
  )
}
export function Steps() {
  return (
    <section id="how">
      <div className="wrap">
        <h2>From file to first sale</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            [FileUp, 'Upload your product', 'Add your file, choose a cover and set your price.'],
            [Link2, 'Share one link', 'Put your storefront in your bio or send it directly.'],
            [Wallet, 'Deliver instantly', 'Buyers get a private download after checkout.'],
          ].map(([Icon, title, copy]) => (
            <article key={title}>
              <Icon />
              <h3>{title}</h3>
              <p>{copy}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
export function Pricing() {
  return (
    <section id="pricing" className="wrap">
      <h2>Simple pricing</h2>
      <div className="grid md:grid-cols-2 gap-5">
        {[
          ['Free', '$0', 'Publish up to 3 products.'],
          ['Pro', '$9/month', 'Publish unlimited products.'],
        ].map(([name, price, copy]) => (
          <article className="panel stack" key={name}>
            <h3>
              {name} · {price}
            </h3>
            <p>{copy} Includes your own store link and sales history.</p>
            <a href="/register" className="btn">
              Start free <ArrowRight size={18} />
            </a>
          </article>
        ))}
      </div>
    </section>
  )
}
export function Sample() {
  return (
    <section id="example" className="sample">
      <div className="panel stack">
        <a href="#" className="self-end underline">
          Close example ×
        </a>
        <h2>Maya’s store</h2>
        <p>Sample store · Preview only</p>
        {['Golden Hour Presets · $29', 'The Creator Playbook · $49', 'Content Planner · $15'].map(
          (v, i) => (
            <div key={v} className="item">
              <img className="thumb" alt="" src={'/cover' + i + '.svg'} />
              <b>{v}</b>
            </div>
          ),
        )}
        <a href="/register" className="btn">
          Create your store
        </a>
      </div>
    </section>
  )
}
