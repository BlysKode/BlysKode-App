import HomeHero from '../components/home/HomeHero'
import { Programs, Process, Proof, Questions } from '../components/home/HomeSections'
import CTASection from '../components/CTASection'
import '../components/home/home.css'

export default function Home() {
  return (
    <div className="home">
      <HomeHero />
      <Proof />
      <Programs />
      <Process />
      <Questions />
      <CTASection />
    </div>
  )
}
