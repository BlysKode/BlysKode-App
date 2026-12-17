import Hero from '../components/Hero'
import Stack from '../components/Stack'
import Services from '../components/Services'
import Process from '../components/Process'
import WhyChooseUs from '../components/WhyChooseUs'
import Results from '../components/Results'
import FAQ from '../components/FAQ'
import CTASection from '../components/CTASection'

export default function Home() {
  return (
    <div className="relative isolate overflow-hidden">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="glow-top absolute inset-x-0 top-0 h-[900px]" />
        <div className="glow-mid absolute top-[1150px] left-1/2 size-[720px] -translate-x-1/2" />
        <div className="glow-left absolute top-[2050px] -left-[380px] size-[900px]" />
      </div>
      <Hero />
      <Stack />
      <Services />
      <Process />
      <WhyChooseUs />
      <Results />
      <FAQ />
      <CTASection />
    </div>
  )
}
