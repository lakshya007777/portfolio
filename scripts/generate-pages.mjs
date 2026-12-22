import { cp, mkdir, readFile, readdir, writeFile } from 'node:fs/promises'
import { basename, join } from 'node:path'
import assert from 'node:assert/strict'
import sharp from 'sharp'
import * as portfolio from '../dist-ssr/prerender.js'
import { createResume } from './resume.mjs'
import { config } from './config.mjs'

const { site, projects, rendered, overview, full } = portfolio
const { verification, key } = config()
// Keep Finder metadata and local dotfiles out of the published directory.
await cp('public', 'dist', { recursive: true, filter: file => !basename(file).startsWith('.') })
const template = await readFile('dist/index.html', 'utf8')
const root = '<div id="root"></div>'
const font = (await readdir('dist/assets')).find(name => /^manrope-latin-wght-normal-.*\.woff2$/.test(name))
assert.ok(font && template.includes(root))
const preload = '<link rel="preload" href="/assets/' + font + '" as="font" type="font/woff2" crossorigin>'
const detail = template.replace('<html lang="en">', '<html lang="en" data-static>')
  .replace(/<script type="module"[^>]*><\/script>/g, '')
  .replace(/<link rel="modulepreload"[^>]*>/g, '')
assert.ok(!detail.includes('type="module"') && detail.includes('data-static'))
for (const { path, head, body } of rendered) {
  const html = (path === '/' ? template : detail)
    .replace(/<title>.*?<\/title>/, () => [preload, head, path === '/' ? verification : ''].join('\n'))
    .replace(root, () => '<div id="root">' + body + '</div>')
  const directory = join('dist', path)
  await mkdir(directory, { recursive: true })
  await writeFile(join(directory, 'index.html'), html)
}
const sitemap = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...rendered.map(({ url, lastModified }) => {
    const date = lastModified ? '<lastmod>' + lastModified + '</lastmod>' : ''
    return '  <url><loc>' + url + '</loc>' + date + '</url>'
  }),
  '</urlset>', '',
]
await writeFile('dist/sitemap.xml', sitemap.join('\n'))
await writeFile('dist/llms.txt', overview)
await writeFile('dist/llms-full.txt', full)
if (key) await writeFile('dist/' + key + '.txt', key)
await writeFile(join('dist', site.resumeUrl), await createResume(portfolio))
await mkdir('dist/small', { recursive: true })
await mkdir('dist/social', { recursive: true })
await sharp('public/favicon.svg', { density: 300 }).resize(180).png().toFile('dist/apple-touch-icon.png')
await sharp('public/portrait.webp').resize(520).webp({ quality: 82 }).toFile('dist/small/portrait.webp')
for (const p of projects) {
  const image = sharp('public' + p.image)
  await image.clone().resize(640).webp({ quality: 82 }).toFile('dist/small' + p.image)
  await image.resize(1200, 630, { fit: 'contain', background: '#151623' }).jpeg({ quality: 87 }).toFile('dist/social/' + p.slug + '.jpg')
}
console.log('Generated ' + rendered.length + ' HTML pages, résumé, images, sitemap and Markdown files')
