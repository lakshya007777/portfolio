import { ArrowUpRight, Plus } from 'lucide-react'
import { achievements, site } from '../../data/site'

export function Achievements() {
  return (
    <section className="band" id="achievements">
      <div className="wrap experience">
        <div>
          <h2>Experience &amp;<br /> achievements<span>.</span></h2>
          <div className="stats">
            {achievements.map(([number, label]) => (
              <div key={label}><strong>{number}</strong>{label}</div>
            ))}
          </div>
          <div className="reading-links">
            <a href="/experience/">Project history <ArrowUpRight size={15} /></a>
            <a href="/achievements/">Hackathons and certificates <ArrowUpRight size={15} /></a>
          </div>
        </div>
        <div className="timeline">
          <h3>Project timeline</h3>
          {site.milestones.slice().reverse().map(([date, title, note, repo]) => (
            <details key={repo}>
              <summary><span>{date}</span>{title} <Plus size={18} /></summary>
              <p>{note}</p>
              <a className="inline-link" href={site.github + '/' + repo} target="_blank" rel="noreferrer">View source <ArrowUpRight size={16} /></a>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
