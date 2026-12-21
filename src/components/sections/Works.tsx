import { ArrowUpRight, Github, Plus } from 'lucide-react'
import { projects, site, type Category, type Project } from '../../data/site'

const filters = ['All', 'Web', 'Apps', 'Games', 'AI'] as const

function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="project">
      <a className="preview" href={project.demo || site.github + '/' + project.repo}
        aria-label={project.title + (project.demo ? ' live demo' : ' repository')} target="_blank" rel="noreferrer">
        <img src={project.image} alt={project.alt} width="1440" height={project.height} loading="lazy"
          srcSet={import.meta.env.PROD ? `/small${project.image} 640w, ${project.image} 1440w` : undefined}
          sizes="(max-width: 700px) 90vw, (max-width: 1100px) 44vw, 580px" />
      </a>
      <div className="project-body">
        <div className="tags">{project.stack.map(skill => <span key={skill}>{skill}</span>)}</div>
        <h3><a href={'/projects/' + project.slug + '/'}>{project.title}</a></h3>
        <p>{project.description}</p>
        <details>
          <summary>Case study<span className="sr-only"> for {project.title}</span> <Plus size={17} /></summary>
          <h4>The problem</h4>
          <p>{project.challenge}</p>
          <h4>How it works</h4>
          <p>{project.solution}</p>
          <a className="inline-link mt-3" href={'/projects/' + project.slug + '/'}>Read the full case study <ArrowUpRight size={16} /></a>
        </details>
        <div className="project-links">
          {project.demo && <a href={project.demo} target="_blank" rel="noreferrer">Live demo <ArrowUpRight size={16} /></a>}
          <a href={site.github + '/' + project.repo} target="_blank" rel="noreferrer"><Github size={16} /> GitHub</a>
        </div>
      </div>
    </article>
  )
}

type Props = {
  category: Category | 'All'
  choose: (value: Category | 'All') => void
}

export function Works({ category, choose }: Props) {
  const visible = projects.filter(project => category === 'All' || project.category.includes(category))
  return (
    <section id="works" className="band">
      <div className="wrap">
        <div className="work-head">
          <h2>Featured projects<span>.</span></h2>
          <div className="filters" role="group" aria-label="Filter projects">
            {filters.map(value => (
              <button key={value} aria-pressed={category === value} onClick={() => choose(value)}>{value}</button>
            ))}
          </div>
        </div>
        <p className="sr-only" aria-live="polite">{visible.length} {visible.length === 1 ? 'project' : 'projects'} in {category}</p>
        <div className={'projects' + (visible.length === 5 ? ' featured' : '')}>
          {visible.map(project => <ProjectCard project={project} key={project.repo} />)}
        </div>
        <a className="inline-link mt-6" href="/projects/">Explore the project library <ArrowUpRight size={15} /></a>
      </div>
    </section>
  )
}
