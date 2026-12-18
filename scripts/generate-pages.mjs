import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import assert from 'node:assert/strict'
import { pages, overview } from '../dist-ssr/prerender.js'

// Reuse Vite's production asset URLs and the exact React tree the browser hydrates.
const template = await readFile('dist/index.html', 'utf8')
const root = '<div id="root"></div>'
assert.ok(template.includes(root))
assert.match(template, /<title>.*?<\/title>/)
assert.equal(new Set(pages.map(page => page.url)).size, pages.length)
for (const { path, head, body, url } of pages) {
  const html = template
    .replace(/<title>.*?<\/title>/, () => head)
    .replace(root, () => '<div id="root">' + body + '</div>')
  assert.ok(html.includes('rel="canonical" href="' + url + '"'))
  assert.equal(html.match(/<h1\b/g)?.length, 1)
  assert.ok(pages[0].body.includes('href="' + path + '"') || path === '/')
  const directory = join('dist', path)
  await mkdir(directory, { recursive: true })
  await writeFile(join(directory, 'index.html'), html)
}
const sitemap = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...pages.map(({ url }) => '  <url><loc>' + url + '</loc></url>'),
  '</urlset>', '',
]
await writeFile('dist/sitemap.xml', sitemap.join('\n'))
await writeFile('dist/llms.txt', overview)
console.log('Generated ' + pages.length + ' HTML pages, sitemap.xml and llms.txt')
