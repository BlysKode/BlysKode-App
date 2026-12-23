import { ArrowDownRight, ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import Orbit3D from './Orbit3D'

// Technology marks from Simple Icons.
const stack = [
  ['react', 'React'], ['typescript', 'TypeScript'], ['nodedotjs', 'Node.js'],
  ['python', 'Python'], ['postgresql', 'PostgreSQL'], ['docker', 'Docker'],
]

export default function HomeHero() {
  return (
    <>
      <section className="studio">
        <div className="shell studio-grid">
          <div className="pitch">
            <p className="availability"><i />Software studio · Brooklyn, NY</p>
            <h1>Software that<br />moves you<br /><em>forward.</em></h1>
            <p className="summary">We design and build custom software, AI systems and cloud platforms for growing businesses.</p>
            <div className="actions">
              <Link className="btn btn-primary" to="/contact">Start a project <ArrowUpRight size={19} /></Link>
              <Link className="btn btn-secondary" to="/#case-studies">View our work <ArrowDownRight size={18} /></Link>
            </div>
          </div>
          <Orbit3D />
        </div>
      </section>
      <div className="stack">
        <div className="shell">
          <p>Our tech stack</p>
          {stack.map(([icon, label]) => (
            <span key={icon}><img src={`/stack/${icon}.svg`} width="29" height="29" alt="" />{label}</span>
          ))}
        </div>
      </div>
    </>
  )
}
