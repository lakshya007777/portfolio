import { ArrowUpRight, Github, Instagram, Linkedin, Mail } from 'lucide-react'
import { site } from '../../data/site'

export function Contact() {
  return (
    <section id="contact" className="band">
      <div className="wrap contact">
        <div>
          <p className="availability"><span /> Available for freelance</p>
          <h2>Let’s work together<span>.</span></h2>
          <p>Have an idea for an app, a website or a game? Tell me about it.</p>
          <p>I’m @{site.handle} on GitHub and Instagram.</p>
        </div>
        <div className="actions">
          {site.email && <a className="btn dark-btn" href={'mailto:' + site.email}><Mail size={18} /> Email me</a>}
          <a className="btn primary" href={site.linkedin} target="_blank" rel="me noreferrer">
            <Linkedin size={18} /> <span><span className="max-[390px]:hidden">Message on </span>LinkedIn</span> <ArrowUpRight size={17} />
          </a>
          <a className="circle" href={site.github} aria-label={'GitHub @' + site.handle} target="_blank" rel="me noreferrer"><Github size={19} /></a>
          <a className="circle" href={site.instagram} aria-label={'Instagram @' + site.handle} target="_blank" rel="me noreferrer"><Instagram size={19} /></a>
        </div>
      </div>
    </section>
  )
}
