import { ArrowLeft, ArrowUpRight, Github } from 'lucide-react'
import { site, type Project } from './data/site'
import { ThemeToggle } from './components/ui/ThemeToggle'

export function ProjectPage({ project }: { project: Project }) {
  return (
    <>
      <header className="wrap mast-inner flex items-center justify-between">
        <a href="/#works" className="inline-link"><ArrowLeft size={18} /> All projects</a>
        <ThemeToggle />
      </header>
      <main className="wrap case">
        <article>
          <p>Project by <a className="inline-link" rel="author" href="/">{site.displayName}</a></p>
          <h1>{project.title}</h1>
          <p className="case-lead">{project.description}</p>
          <div className="tags">{project.stack.map(item => <span key={item}>{item}</span>)}</div>
          <img src={project.image} alt={project.title + ' interface'} fetchPriority="high" />
          <h2>The problem</h2>
          <p>{project.challenge}</p>
          <h2>How it works</h2>
          <p>{project.solution}</p>
          <h2>{project.insight}</h2>
          <p>{project.implementation}</p>
          <div className="actions">
            {project.demo && <a className="btn primary" href={project.demo}>Live demo <ArrowUpRight size={17} /></a>}
            <a className="btn outline" href={site.github + '/' + project.repo}><Github size={17} /> View source</a>
          </div>
        </article>
        <footer><a href="/">Lakshya Kumar Singh</a><a href="/#contact">Let’s talk <ArrowUpRight size={17} /></a></footer>
      </main>
    </>
  )
}
