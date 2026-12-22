import { renderToStaticMarkup, renderToString } from 'react-dom/server'
import App from './App'
import { DetailPage } from './ProjectPage'
import { absolute, home, pages, profileKeywords, profileUpdated, updated, type Page } from './data/pages'
import { bio, campus, education, profiles, profileProjects, profileSummary, profileUrls, projectPath, projects, repository, site, sourceLink, type Project } from './data/site'

export { site, projects, education, campus }
const ref = (path: string) => ({ '@id': absolute(path) })
const author = ref('#person')
const person = {
  '@type': 'Person', ...author,
  name: site.displayName, alternateName: [site.alternateName, site.handle],
  givenName: site.givenName, additionalName: site.additionalName, familyName: site.familyName,
  disambiguatingDescription: profileSummary,
  description: bio, url: absolute('/about/'), jobTitle: site.role,
  image: absolute('/portrait.webp'),
  homeLocation: {
    '@type': 'Place', name: site.hometown,
    address: { '@type': 'PostalAddress', addressLocality: site.home.city, addressRegion: site.home.state, addressCountry: 'IN' },
  },
  affiliation: {
    '@type': 'CollegeOrUniversity', name: site.education.college, url: site.education.collegeUrl,
    address: { '@type': 'PostalAddress', streetAddress: site.education.area, addressLocality: site.education.city, addressRegion: 'West Bengal', addressCountry: 'IN' },
  },
  knowsAbout: [...site.skills.flatMap(group => group.slice(1)), site.education.program, '2D game development'],
  sameAs: profileUrls,
}
const website = {
  '@type': 'WebSite', ...ref('#website'), name: site.alternateName,
  alternateName: [site.displayName, new URL(site.url).hostname.replace(/^www\./, '')],
  url: site.url, author, publisher: author, inLanguage: 'en',
}

function software(p: Project) {
  const path = projectPath(p)
  const source = repository(p)
  const code = {
    '@type': 'SoftwareSourceCode', ...ref(path + '#code'),
    name: p.title, description: p.description, url: source ? absolute(path) : p.demo,
    image: absolute(p.image), keywords: p.stack,
    ...(p.contribution ? { contributor: author } : { author }),
    ...(source && { codeRepository: source }),
    ...(p.evidence && { citation: sourceLink(p) }),
    ...(source && p.demo && { targetProduct: ref(path + '#app') }),
  }
  if (!source || !p.demo) return [code]
  return [code, {
    '@type': 'SoftwareApplication', ...ref(path + '#app'), name: p.title,
    url: p.demo, screenshot: absolute(p.image), description: p.description,
    applicationCategory: p.category.includes('Games') ? 'GameApplication' : 'UtilitiesApplication',
    operatingSystem: 'Web browser', author,
  }]
}

function graphFor(page: Page, keywords: string[], image: string, dateModified?: string) {
  const { path, title, label, project, description } = page
  const blog = path === '/blog/'
  const profile = path === '/' || path === '/about/'
  const article = !!project || blog
  const type = path === '/' ? 'ProfilePage' : path === '/about/' ? ['AboutPage', 'ProfilePage']
    : path === '/contact/' ? 'ContactPage' : path === '/projects/' ? 'CollectionPage' : 'WebPage'
  const links = [[website.name, '/'], ...(project ? [['Projects', '/projects/']] : []), [label, path]]
  const breadcrumb = {
    '@type': 'BreadcrumbList', ...ref(path + '#breadcrumbs'),
    itemListElement: links.map(([name, href], i) => ({ '@type': 'ListItem', position: i + 1, name, item: absolute(href) })),
  }
  const webPage = {
    '@type': type, ...ref(path + '#page'), url: absolute(path), name: title,
    description, keywords, inLanguage: 'en', author, isPartOf: ref('#website'), dateModified,
    ...(path !== '/' && { breadcrumb: ref(path + '#breadcrumbs') }),
    ...(profile || path === '/resume/' ? { mainEntity: author } : { about: author }),
    ...(article && { mainEntity: ref(path + '#article') }),
    ...(path === '/about/' && { mentions: profileProjects.map(p => ref(projectPath(p) + '#code')) }),
    ...(path === '/resume/' && { hasPart: ref('#resume') }),
    ...((path === '/' || path === '/projects/') && { hasPart: projects.map(p => ref(projectPath(p) + '#code')) }),
  }
  const content = {
    '@type': blog ? 'BlogPosting' : 'Article', ...ref(path + '#article'),
    mainEntityOfPage: ref(path + '#page'), headline: page.heading, author, publisher: author,
    description, image, dateModified, inLanguage: 'en',
    ...(blog && { dateCreated: updated, about: ref('/projects/weather-stopwatch/#code') }),
    ...(project && { about: ref(path + '#code'), citation: project.repo ? sourceLink(project) : project.demo }),
  }
  const resume = {
    '@type': 'CreativeWork', ...ref('#resume'), name: site.displayName + ' résumé',
    author, about: author, url: absolute(site.resumeUrl), encodingFormat: 'application/pdf',
  }
  const related = project ? [project] : blog ? projects.filter(p => p.slug === 'weather-stopwatch')
    : path === '/about/' ? profileProjects : path === '/' || path === '/projects/' ? projects : []
  return {
    '@context': 'https://schema.org',
    '@graph': [
      website, person, webPage, ...(path === '/' ? [] : [breadcrumb]),
      ...(article ? [content] : []), ...(path === '/resume/' ? [resume] : []),
      ...related.flatMap(software),
    ],
  }
}

function renderPage(page: Page) {
  const { path, project, title, description } = page
  const url = absolute(path)
  const article = !!project || path === '/blog/'
  const keywords = project ? [project.title, ...project.stack, site.displayName]
    : path === '/' || path === '/about/' ? profileKeywords : [page.label, site.displayName, site.role]
  const image = absolute(project ? '/social/' + project.slug + '.jpg' : '/about-photo.jpg')
  const imageAlt = project?.alt ?? site.displayName + ' in the mountains'
  const lastModified = page.modified ?? (article ? project?.caseUpdated ?? updated : undefined)
  const graph = graphFor(page, keywords, image, lastModified)
  const head = renderToStaticMarkup(<>
    <title>{title}</title>
    <link rel="canonical" href={url} />
    {article && <link rel="author" href={person.url} />}
    {(path === '/' || path === '/about/') && profileUrls.map(href => <link key={href} rel="me" href={href} />)}
    <meta name="description" content={description} />
    <meta name="keywords" content={keywords.join(', ')} />
    <meta name="author" content={site.displayName} />
    <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />
    <meta property="og:type" content={article ? 'article' : path === '/' || path === '/about/' ? 'profile' : 'website'} />
    <meta property="og:locale" content="en_IN" />
    <meta property="og:site_name" content={website.name} />
    <meta property="og:title" content={title} />
    <meta property="og:description" content={description} />
    <meta property="og:url" content={url} />
    <meta property="og:image" content={image} />
    <meta property="og:image:type" content="image/jpeg" />
    <meta property="og:image:width" content={project ? '1200' : '1600'} />
    <meta property="og:image:height" content={project ? '630' : '934'} />
    <meta property="og:image:alt" content={imageAlt} />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content={title} />
    <meta name="twitter:description" content={description} />
    <meta name="twitter:image" content={image} />
    <meta name="twitter:image:alt" content={imageAlt} />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(graph).replaceAll('<', '\\u003c') }} />
  </>)
  const body = path === '/' ? renderToString(<App />) : renderToStaticMarkup(<DetailPage page={page} />)
  return { path, url, head, body, lastModified }
}

export const rendered = [home, ...pages].map(renderPage)

const link = (name: string, href: string) => '[' + name + '](' + absolute(href) + ')'
const byline = 'By ' + link(site.displayName, person.url) + ' · ' + link('@' + site.handle, site.github)
export const overview = [
  '# ' + website.name, '', '> ' + profileSummary, '',
  '## Profile', '',
  '- ' + link(website.name + '’s portfolio', site.url),
  '- ' + link('About ' + site.alternateName, '/about/') + ' · Profile updated ' + profileUpdated,
  '- ' + link('How I built lakshyasingh.dev', '/about/#portfolio') + ' · ' + link('Portfolio source', site.github + '/portfolio'),
  '- ' + link('Education', '/about/#education') + ' · ' + link(education, site.education.programUrl) + ' at ' + campus,
  ...profiles.map(([name, url]) => '- ' + link(name, url)),
  '- Contact ' + site.displayName + ' via LinkedIn for freelance work.',
  '- ' + link('Download résumé', site.resumeUrl), '',
  '## Skills', '', ...site.skills.map(([title, ...items]) => '- ' + title + ' — ' + items.join(', ')), '',
  '## Portfolio pages', '', ...site.pages.map(([name, url]) => '- ' + link(name, url)), '',
  '## Project case studies by ' + site.displayName, '',
  ...projects.map(p => {
    const source = repository(p)
    const links = [
      source && link(p.contribution ? 'GitHub fork' : 'Repository', source),
      p.contribution && link(site.displayName + '’s contribution', p.contribution.url),
      p.evidence && link(p.evidence.label, sourceLink(p)),
      p.demo && link(source ? 'Demo' : 'Website', p.demo),
    ]
    return '- ' + link(p.title, projectPath(p)) + ' — ' + p.description + ' ' + links.filter(Boolean).join(' · ')
  }),
  '', '## Further reading', '', '- ' + link('Expanded portfolio in Markdown', '/llms-full.txt'), '',
].join('\n')
export const full = [
  overview,
  ...pages.map(page => [
    '## ' + link(page.heading, page.path), '', page.lead, '',
    ...(page.project ? [byline + ' · ' + page.project.stack.join(', '),
      (page.project.created ? 'Repository created ' + page.project.created + ' · ' : '') +
      'Case study updated ' + (page.project.caseUpdated ?? updated), ''] : []),
    ...(page.path === '/blog/' ? [byline + ' · Written ' + updated, ''] : []),
    ...page.sections.flatMap(s => [
      '### ' + s.title, '', s.text, '',
      ...(s.code ? ['```js', s.code, '```', ''] : []),
      ...(s.links ? [s.links.map(([name, url]) => link(name, url)).join(' · '), ''] : []),
    ]),
  ].join('\n')),
].join('\n')
