import assert from 'node:assert/strict'
import { readFile, stat } from 'node:fs/promises'
import { join } from 'node:path'
import { parse } from 'parse5'
import { SaxesParser } from 'saxes'
import robotsParser from 'robots-parser'
import { PDFDocument } from 'pdf-lib'
import sharp from 'sharp'
import { site, rendered, projects } from '../dist-ssr/prerender.js'
import { config } from './config.mjs'
import { checkGraph } from './structured-data.mjs'

const { key, verification } = config()
const read = path => readFile(join('dist', path), 'utf8')
const base = 'https://www.lakshyasingh.dev/'
assert.equal(site.url, base)
const paths = new Set(rendered.map(p => p.path))
assert.equal(paths.size, rendered.length)
for (const [, href] of site.pages) assert.ok(paths.has(href), href)
for (const project of projects) assert.ok(paths.has('/projects/' + project.slug + '/'))
const bots = robotsParser(base + 'robots.txt', await read('robots.txt'))
assert.deepEqual(bots.getSitemaps(), [base + 'sitemap.xml'])
const agents = ['Googlebot', 'bingbot', 'OAI-SearchBot', 'ChatGPT-User', 'PerplexityBot',
  'Perplexity-User', 'Claude-SearchBot', 'Claude-User', 'DuckDuckBot', 'OtherSearchBot']
function crawlable(url) {
  for (const bot of agents) assert.equal(bots.isAllowed(url, bot), true, bot + ' blocked at ' + url)
}
for (const bot of ['GPTBot','ClaudeBot','Google-Extended','Applebot-Extended','CCBot']) {
  assert.equal(bots.isAllowed(base, bot), false, bot + ' training policy')
}

const sitemap = []
const dates = new Map()
const xml = new SaxesParser({ xmlns: true })
const stack = []
let loc = '', lastmod = ''
xml.on('opentag', tag => {
  assert.equal(tag.uri, 'http://www.sitemaps.org/schemas/sitemap/0.9')
  if (stack.length === 2) assert.equal(tag.local, loc ? 'lastmod' : 'loc')
  else assert.equal(tag.local, ['urlset','url'][stack.length])
  stack.push(tag.local)
})
xml.on('text', s => {
  if (stack.at(-1) === 'loc') loc += s
  else if (stack.at(-1) === 'lastmod') lastmod += s
  else assert.ok(!s.trim())
})
xml.on('closetag', () => {
  if (stack.pop() !== 'url') return
  sitemap.push(loc)
  if (lastmod) {
    assert.match(lastmod, /^\d{4}-\d{2}-\d{2}$/)
    assert.equal(new Date(lastmod).toISOString().slice(0,10), lastmod)
    dates.set(loc, lastmod)
  }
  loc = lastmod = ''
})
xml.write(await read('sitemap.xml')).close()
assert.deepEqual(sitemap.sort(), rendered.map(p => p.url).sort())
const overview = await read('llms.txt')
const full = await read('llms-full.txt')
assert.ok(overview.startsWith('# ' + site.alternateName + '\n'))
for (const file of ['robots.txt', 'sitemap.xml', 'llms.txt', 'llms-full.txt']) crawlable(base + file)
const profileUrls = [site.github, site.linkedin, site.instagram]
for (const name of [site.displayName, site.alternateName, '@' + site.handle, ...profileUrls, site.hometown, site.education.college, site.education.program, ...sitemap]) {
  for (const md of [overview, full]) assert.ok(md.includes(name), 'Missing from Markdown: ' + name)
}
for (const p of projects) assert.ok(full.includes(p.architecture) && full.includes(p.implementation))
const examples = projects.filter(p => p.evidence)
assert.ok(examples.find(p => p.slug === 'fairness-audit')?.contribution?.url)
for (const slug of ['deadline-guardian-ai', 'fairness-audit']) assert.ok(examples.some(p => p.slug === slug))
for (const p of examples) {
  assert.match(p.evidence.commit, /^[0-9a-f]{40}$/)
  assert.match(p.evidence.lines, /^L\d+-L\d+$/)
  assert.ok(full.includes(p.evidence.summary))
}
assert.equal(await read(key + '.txt'), key)
crawlable(base + key + '.txt')
const pdf = await PDFDocument.load(await readFile(join('dist', site.resumeUrl)))
assert.equal(pdf.getAuthor(), site.displayName)
assert.equal(pdf.getPageCount(), 1)

const attributes = node => Object.fromEntries(node.attrs.map(a => [a.name, a.value]))
const content = node => node.value ?? node.childNodes?.map(content).join('') ?? ''
function* walk(node) {
  if (node.tagName) yield node
  for (const child of node.childNodes || []) yield* walk(child)
}
const unique = { title: new Set(), description: new Set() }
const ids = new Map()
const links = new Map()
const assets = new Set()
const external = new Set()
const vocab = process.argv[2] ? JSON.parse(await readFile(process.argv[2], 'utf8')) : null
for (const { path, url } of rendered) {
  assert.match(path, /^\/(?:[a-z0-9-]+\/)*$/)
  assert.equal(url, new URL(path, base).href)
  crawlable(url)
  const html = await read(path + 'index.html')
  if (path === '/') assert.ok(html.includes(verification))
  const errors = []
  const nodes = [...walk(parse(html, { onParseError: error => errors.push(error.code) }))]
  assert.deepEqual(errors, [], path + ' HTML parsing')
  const all = tag => nodes.filter(n => n.tagName === tag)
  function one(tag, attr, value) {
    const items = all(tag).filter(n => !attr || attributes(n)[attr] === value)
    assert.equal(items.length, 1, path + ' expected one ' + (value || tag))
    return items[0]
  }
  function meta(name) {
    const value = attributes(one('meta', name.startsWith('og:') ? 'property' : 'name', name)).content
    assert.ok(value?.trim(), path + ' missing ' + name)
    return value
  }
  assert.equal(attributes(one('html')).lang, 'en')
  one('link','rel','icon')
  one('link','rel','apple-touch-icon')
  assert.equal(attributes(one('link','rel','canonical')).href, url)
  assert.equal(meta('og:url'), url)
  assert.equal(meta('og:site_name'), site.alternateName)
  if (path !== '/') {
    const trail = one('nav', 'aria-label', 'Breadcrumb')
    const first = [...walk(trail)].find(n => n.tagName === 'a')
    assert.equal(attributes(first).href, '/')
    assert.equal(content(first), site.alternateName)
  }
  if (meta('og:type') === 'article') {
    assert.equal(attributes(one('link','rel','author')).href, base + 'about/')
    const author = one('a','rel','author')
    assert.equal(attributes(author).href, '/about/')
    assert.equal(content(author), site.displayName)
    const byline = one('p', 'class', 'byline')
    const profile = [...walk(byline)].find(n => n.tagName === 'a' && attributes(n).rel === 'me')
    assert.ok(profile, 'Missing byline profile on ' + path)
    assert.equal(attributes(profile).href, site.github)
    assert.equal(content(profile), '@' + site.handle)
  }
  if (['/', '/about/', '/resume/'].includes(path)) one('a', 'href', site.education.programUrl)
  if (path === '/about/') {
    const intro = content(one('p', 'class', 'case-lead'))
    for (const fact of [site.displayName, site.alternateName, site.hometown, site.education.college, site.education.city, '@' + site.handle]) {
      assert.ok(intro.includes(fact), 'About introduction is missing ' + fact)
    }
  }
  assert.equal(meta('author'), site.displayName)
  assert.match(meta('robots'), /^index, follow/)
  assert.doesNotMatch(meta('robots'), /noindex|none|nosnippet|nofollow/i)
  for (const tag of all('meta')) {
    const { name, content } = attributes(tag)
    if (/bot|robots/i.test(name)) assert.doesNotMatch(content, /noindex|none|nosnippet|nofollow/i)
  }
  assert.ok(content(one('main')).trim().length > 300, path + ' missing static content')
  if (['/', '/about/', '/contact/'].includes(path)) {
    assert.ok(content(one('main')).includes('@' + site.handle), 'Missing profile handle on ' + path)
    const linked = tag => new Set(all(tag).map(attributes)
      .filter(a => a.rel?.split(/\s+/).includes('me')).map(a => a.href))
    assert.deepEqual(linked('a'), new Set(profileUrls), 'Profile links on ' + path)
    if (path !== '/contact/') assert.deepEqual(linked('link'), new Set(profileUrls), 'Profile metadata on ' + path)
  }
  assert.ok(content(one('h1')).trim())
  const title = content(one('title'))
  const description = meta('description')
  if (path === '/' || path === '/about/') {
    assert.ok(title.startsWith(site.alternateName + ' | '), path + ' missing public name in title')
    assert.ok(content(one('h1')).includes(site.alternateName), path + ' missing public name in heading')
    if (path === '/about/') assert.ok(title.includes(site.hometown), 'Missing hometown in About title')
    for (const term of [site.displayName, site.alternateName, site.hometown]) {
      assert.ok(description.includes(term), path + ' missing ' + term + ' in description')
    }
    const intro = one('p', 'class', path === '/' ? 'about-intro' : 'case-lead')
    for (const term of [site.displayName, site.alternateName, site.hometown, '@' + site.handle]) {
      assert.ok(content(intro).includes(term), path + ' missing ' + term + ' in visible biography')
    }
  }
  for (const [k,v] of Object.entries({ title, description })) {
    assert.ok(!unique[k].has(v), 'Duplicate ' + k + ' at ' + path)
    unique[k].add(v)
    for (const prefix of ['og:', 'twitter:']) assert.equal(meta(prefix + k), v)
  }
  for (const name of ['keywords', 'viewport', 'og:site_name', 'og:type', 'og:image:alt', 'twitter:image:alt']) meta(name)
  assert.equal(meta('twitter:card'), 'summary_large_image')
  assert.equal(meta('twitter:image'), meta('og:image'))
  const img = new URL(meta('og:image'))
  assert.equal(img.origin, new URL(base).origin)
  assets.add(img.pathname)
  const image = await sharp(join('dist', img.pathname)).metadata()
  assert.equal(meta('og:image:type'), 'image/' + image.format)
  assert.equal(image.width, Number(meta('og:image:width')))
  assert.equal(image.height, Number(meta('og:image:height')))
  const graph = JSON.parse(content(one('script','type','application/ld+json')))
  checkGraph(graph, { url, path, site, title, description, vocab })
  const graphNode = id => graph['@graph'].find(n => n['@id'] === id)
  const page = graphNode(url + '#page')
  assert.equal(page.dateModified, dates.get(url), 'Sitemap and page dates differ at ' + path)
  if (path === '/about/') assert.equal(attributes(one('time')).datetime, page.dateModified)
  for (const p of examples) {
    const study = '/projects/' + p.slug + '/'
    const source = site.github + '/' + p.repo + '/blob/' + p.evidence.commit + '/' + p.source + '#' + p.evidence.lines
    const codeId = new URL(study + '#code', base).href
    if (p.contribution && (path === study || path === '/about/')) {
      one('a', 'href', p.contribution.url)
      assert.ok(overview.includes(p.contribution.url) && full.includes(p.contribution.url))
    }
    if (path === '/about/') {
      const section = one('section', 'id', p.slug)
      const hrefs = [...walk(section)].filter(n => n.tagName === 'a').map(n => attributes(n).href)
      assert.ok(content(section).includes(p.evidence.summary) && hrefs.includes(study) && hrefs.includes(source))
      assert.ok(page.mentions.some(ref => ref['@id'] === codeId))
      assert.ok(overview.includes(source) && full.includes(source))
    }
    if (path === study) {
      assert.equal(graphNode(url + '#article').citation, source)
      one('a', 'href', source)
    }
    if (['/', '/about/', '/projects/', study].includes(path)) {
      const code = graphNode(codeId)
      assert.equal(code.citation, source)
      assert.equal(code.codeRepository, site.github + '/' + p.repo)
      const role = p.contribution ? 'contributor' : 'author'
      assert.equal(code[role]['@id'], base + '#person')
    }
  }
  const anchors = nodes.map(n => attributes(n).id).filter(Boolean)
  ids.set(path, new Set(anchors))
  assert.equal(ids.get(path).size, anchors.length, 'Duplicate element ID ' + path)
  const targets = []
  for (const node of nodes) {
    const { src, href, srcset, alt, width, height } = attributes(node)
    if (node.tagName === 'img') assert.ok(alt && width && height, path + ' missing image attributes')
    const urls = [src, href, ...(srcset?.split(',').map(s => s.trim().split(' ')[0]) ?? [])]
    for (const raw of urls.filter(Boolean)) {
      const dest = new URL(raw, url)
      assert.ok(['https:', 'mailto:'].includes(dest.protocol), raw)
      if (dest.origin !== new URL(base).origin) {
        assert.notEqual(dest.hostname, 'lakshyasingh.dev')
        external.add(dest.href)
      } else if (paths.has(dest.pathname)) {
        targets.push(dest)
      } else {
        assert.match(dest.pathname, /\.\w+$/, 'Broken internal URL ' + raw + ' on ' + path)
        assets.add(dest.pathname)
      }
    }
  }
  links.set(path, targets)
}
for (const [source, targets] of links) for (const t of targets) {
  if (t.hash) assert.ok(ids.get(t.pathname).has(t.hash.slice(1)), 'Broken fragment ' + source + ' → ' + t.href)
}
const visited = new Set(['/'])
for (const path of visited) for (const link of links.get(path)) visited.add(link.pathname)
assert.deepEqual(visited, paths, 'Orphaned page')
for (const asset of assets) {
  crawlable(new URL(asset, base).href)
  const file = await stat(join('dist', asset))
  assert.ok(file.isFile() && file.size > 0, asset)
}
console.log('SEO validation passed for ' + paths.size + ' pages, ' + assets.size + ' assets and ' + external.size + ' external URLs (syntax only).')
console.log('HTML, metadata, linked JSON-LD' + (vocab ? ' and Schema.org vocabulary' : '') + ', robots, sitemap, résumé and both Markdown files passed.')
