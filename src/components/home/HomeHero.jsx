import { ArrowDown, ArrowUpRight, Globe2 } from 'lucide-react'
import { Link } from 'react-router-dom'
import Orbit3D from './Orbit3D'

export default function HomeHero() {
  return (
    <section className="sky">
      <Orbit3D />
      <div className="intro">
        <p className="location">
          <Globe2 size={15} /> Brooklyn, NY <span /> Working worldwide
        </p>
        <h1>
          Custom software.
          <br />
          <em>Built for growth.</em>
        </h1>
        <p className="summary">
          We build web and mobile products, AI systems and cloud platforms. See progress every week and own
          every line of code.
        </p>
        <div className="actions">
          <Link className="btn btn-primary" to="/contact">
            Start a project <ArrowUpRight size={18} />
          </Link>
          <Link className="btn btn-secondary" to="/#case-studies">
            Explore our work <ArrowDown size={17} />
          </Link>
        </div>
      </div>
      <Link to="/#case-studies" className="descend">
        <ArrowDown size={16} /> Scroll to explore
      </Link>
    </section>
  )
}
