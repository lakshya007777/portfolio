import { renderToStaticMarkup, renderToString } from 'react-dom/server'
import App from './App'
import { ProjectPage } from './ProjectPage'
import { projects, site, type Project } from './data/site'

const absolute = (path: string) => new URL(path, site.url).href
const projectPath = (project: Project) => '/projects/' + project.slug + '/'
const person = {
  '@type': 'Person',
  '@id': absolute('#person'),
  name: site.displayName,
  url: site.url,
  image: absolute('/portrait.webp'),
  jobTitle: 'Web Developer and UI Designer',
  knowsAbout: site.skills.flatMap(group => group.slice(1)).concat('2D game development'),
  sameAs: [site.github, site.linkedin],
}
const website = {
  '@type': 'WebSite',
  '@id': absolute('#website'),
  name: site.displayName,
  url: site.url,
  author: { '@id': person['@id'] },
}
const bio = 'Lakshya Kumar Singh builds React and TypeScript web apps, UI designs and 2D games. Explore project case studies, live demos and source code.'

function source(project: Project) {
  return {
    '@type': 'SoftwareSourceCode',
    '@id': absolute(projectPath(project) + '#code'),
    name: project.title,
    description: project.description,
    url: absolute(projectPath(project)),
    image: absolute(project.image),
    codeRepository: site.github + '/' + project.repo,
    author: { '@id': person['@id'] },
    keywords: project.stack.join(', '),
  }
}

function renderPage(project?: Project) {
  const path = project ? projectPath(project) : '/'
  const url = absolute(path)
  const title = project ? project.title + ' | ' + site.displayName : site.displayName + ' | Web Developer & UI Designer'
  const description = project ? project.description + ' A project by ' + site.displayName + '.' : bio
  const image = absolute(project?.image ?? '/about-photo.png')
  const imageAlt = project ? project.title + ' interface' : site.displayName + ' in the mountains'
  const page = {
    '@type': project ? 'WebPage' : 'ProfilePage',
    '@id': url + '#page',
    name: title, url, description, inLanguage: 'en',
    isPartOf: { '@id': website['@id'] },
    mainEntity: { '@id': project ? url + '#code' : person['@id'] },
    ...(!project && { hasPart: projects.map(item => ({ '@id': source(item)['@id'] })) }),
  }
  const graph = {
    '@context': 'https://schema.org',
    '@graph': [website, person, page, ...(project ? [source(project)] : projects.map(source))],
  }
  const head = renderToStaticMarkup(<>
    <title>{title}</title>
    <link rel="canonical" href={url} />
    <meta name="description" content={description} />
    <meta name="author" content={site.displayName} />
    <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />
    <meta property="og:type" content={project ? 'article' : 'profile'} />
    <meta property="og:site_name" content={site.displayName} />
    <meta property="og:title" content={title} />
    <meta property="og:description" content={description} />
    <meta property="og:url" content={url} />
    <meta property="og:image" content={image} />
    <meta property="og:image:alt" content={imageAlt} />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content={title} />
    <meta name="twitter:description" content={description} />
    <meta name="twitter:image" content={image} />
    <meta name="twitter:image:alt" content={imageAlt} />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(graph).replaceAll('<', '\\u003c') }} />
  </>)
  const body = renderToString(project ? <ProjectPage project={project} /> : <App />)
  return { path, url, head, body, title }
}

export const pages = [renderPage(), ...projects.map(renderPage)]
export const overview = [
  '# ' + site.displayName, '', '> ' + bio, '',
  '## Profile', '',
  '- [Portfolio](' + site.url + ')',
  '- [GitHub](' + site.github + ')',
  '- [LinkedIn](' + site.linkedin + ')', '',
  '## Project case studies', '',
  ...projects.map(p => '- [' + p.title + '](' + absolute(projectPath(p)) + '): ' + p.description),
  '',
].join('\n')
