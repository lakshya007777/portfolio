import { useState } from 'react'
import { ArrowUpRight, Pause, Play } from 'lucide-react'
import { TechStack } from '../ui/TechStack'

export function Services() {
  const [moving, setMoving] = useState(true)
  return (
    <section id="services" className="wrap skills">
      <div className="stack-heading">
        <h2>Tech Stack<span>.</span></h2>
        <button className="circle stack-toggle" onClick={() => setMoving(value => !value)}
          aria-label={moving ? 'Pause and show all skills' : 'Animate skills'}>
          {moving ? <Pause size={18} /> : <Play size={18} />}
        </button>
      </div>
      <p className="stack-intro">
        I sketch layouts in Figma and turn them into responsive interfaces with React, TypeScript and Tailwind CSS.
        For Fairness Audit, I used Python to compare predictions. For Bumble bEEs, I used JavaScript to make the targets move.
      </p>
      <TechStack animated={moving} />
      <a className="inline-link" href="/skills/">See these skills in practice <ArrowUpRight size={16} /></a>
    </section>
  )
}
