import Header from '../components/Header'
import Hero from '../components/Hero'
import Projects from '../components/Projects'
import About from '../components/About'
import OutsideWork from '../components/OutsideWork'
import Contact from '../components/Contact'
import { GuideLines } from '../components/ui'

function HomePage() {
  return (
    <div className="relative min-h-screen">
      <GuideLines />
      <Header />
      <main className="relative z-[1]">
        <Hero />
        <Projects />
        <About />
        <OutsideWork />
      </main>
      <Contact />
    </div>
  )
}

export default HomePage
