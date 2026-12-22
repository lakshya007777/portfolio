import { ArrowUpRight, Download, Github } from 'lucide-react'
import { demoLabel, profileUrls, repository, site } from './data/site'
import { profileUpdated, updated, type Page } from './data/pages'
import { Footer } from './components/layout/Footer'
import { ThemeToggle } from './components/ui/ThemeToggle'
import { TechStack } from './components/ui/TechStack'

export { pages } from './data/pages'

export function DetailPage({ page }: { page: Page }) {
  const { project, path } = page
  const blog = path === '/blog/'
  const resume = path === '/resume/'
  const date = (iso: string) => <time dateTime={iso}>{new Date(iso).toLocaleDateString('en-GB', {
    timeZone: 'UTC', day: 'numeric', month: 'long', year: 'numeric',
  })}</time>
  return (
    <>
      <a href="#main" className="skip">Skip to content</a>
      <header className="wrap mast-inner detail-header" id="top">
        <nav aria-label="Breadcrumb">
          <a href="/" aria-label={site.alternateName + ' home'}>{site.alternateName}</a>
          {project && <a href="/projects/">Projects</a>}
          <span aria-current="page">{page.label}</span>
        </nav>
        <ThemeToggle />
      </header>
      <main id="main" className="wrap case">
        <article>
          {(project || blog) && <p className="byline">
            {project ? 'Case study' : 'Engineering notes'} by <a href="/about/" rel="author">{site.displayName}</a>
            {' · '}<a href={site.github} rel="me">@{site.handle}</a>
          </p>}
          <h1>{page.heading}<span>.</span></h1>
          <p className="case-lead">{page.lead}</p>
          {path === '/skills/' && <TechStack />}
          {project && <>
            <div className="tags">{project.stack.map(item => <span key={item}>{item}</span>)}</div>
            <img src={project.image} alt={project.alt} width="1440" height={project.height} fetchPriority="high"
              srcSet={import.meta.env.PROD ? `/small${project.image} 640w, ${project.image} 1440w` : undefined}
              sizes="(max-width: 880px) 88vw, 780px" />
            <p className="dates">
              {project.created && <>Repository created {date(project.created)} · </>}
              Case study updated {date(project.caseUpdated ?? updated)}
            </p>
          </>}
          {blog && <p className="dates">Written {date(updated)}</p>}
          {path === '/about/' && <>
            <p className="dates">Profile updated {date(profileUpdated)}</p>
            <img className="profile-photo" src="/about-photo.jpg" alt={site.displayName + ' in the mountains'} width="1600" height="934" />
          </>}
          {resume && <a className="btn primary mt-6" download href={site.resumeUrl}><Download size={17} /> Download résumé (PDF)</a>}
          {page.sections.map(section => (
            <section key={section.title} id={section.id}>
              <h2>{section.title}</h2>
              <p>{section.text}</p>
              {section.code && <pre><code>{section.code}</code></pre>}
              {section.links && <div className="reading-links">{section.links.map(([name, url]) => (
                <a key={url} href={url} rel={profileUrls.includes(url) ? 'me' : undefined} aria-label={name + ' · ' + section.title}>{name} <ArrowUpRight size={15} /></a>
              ))}</div>}
            </section>
          ))}
          {project && <div className="actions">
            {project.demo && <a className="btn primary" href={project.demo}>{demoLabel(project)} <ArrowUpRight size={17} /></a>}
            {project.repo && <a className="btn outline" href={repository(project)}><Github size={17} /> {project.contribution ? 'View my fork' : 'View source'}</a>}
            <a className="inline-link" href="/#works">All projects</a>
          </div>}
        </article>
      </main>
      <Footer top="#top" />
    </>
  )
}
