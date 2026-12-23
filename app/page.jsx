import { Header, Hero, Steps, Pricing, Sample } from '../ui/Landing'
import { viewer } from '../lib/auth'
import Brand from '../ui/Brand'
export default async function Home() {
  return (
    <main className="home">
      <Header logged={!!(await viewer())} />
      <Hero />
      <Steps />
      <Pricing />
      <Sample />
      <footer>
        <Brand />
      </footer>
    </main>
  )
}
