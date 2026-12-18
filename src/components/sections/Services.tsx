import { site } from '../../data/site'
import { ArrowUpRight, Braces, Layers, PenTool } from 'lucide-react'

const icons = [Layers, PenTool, Braces]

export function Services() {
  return (
    <section id="services" className="wrap skills">
      <h2>Skills & tools<span>.</span></h2>
      <div className="skill-grid">
        {site.skills.map(([label, ...items], i) => {
          const Icon = icons[i]
          return (
            <article key={label}>
              <span className="tile"><Icon /></span>
              <h3>{label}</h3>
              <div className="tags">{items.map(item => <span key={item}>{item}</span>)}</div>
            </article>
          )
        })}
      </div>
      <p className="current">
        <strong>Currently building</strong>
        <span>This portfolio, with React, TypeScript and Tailwind CSS.</span>
        <a className="inline-link" href={site.github + '/portfolio'} target="_blank" rel="noreferrer">
          Explore the code <ArrowUpRight size={15} />
        </a>
      </p>
    </section>
  )
}
