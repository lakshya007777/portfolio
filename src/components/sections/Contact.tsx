import { ArrowUpRight, Github, Linkedin, Mail } from 'lucide-react'
import { site } from '../../data/site'

export function Contact() {
  return (
    <section id="contact" className="band">
      <div className="wrap contact">
        <div>
          <p className="availability"><span /> Available for freelance</p>
          <h2>Let’s work together<span>.</span></h2>
          <p>Have an idea for an app, a website or a game? Tell me about it.</p>
        </div>
        <div className="actions">
          {site.email && <a className="btn dark-btn" href={'mailto:' + site.email}><Mail size={18} /> Email me</a>}
          <a className="btn primary" href={site.linkedin} target="_blank" rel="noreferrer">
            <Linkedin size={18} /> Message on LinkedIn <ArrowUpRight size={17} />
          </a>
          <a className="circle" href={site.github} aria-label="GitHub profile" target="_blank" rel="noreferrer"><Github size={19} /></a>
        </div>
      </div>
    </section>
  )
}
