import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { rendered, site } from '../dist-ssr/prerender.js'

const externalOnly = process.argv.includes('--external')
const base = site.url
const errors = []
async function request(url, agent = 'PortfolioLinkCheck/1.0') {
  const response = await fetch(url, { redirect: 'manual', headers: { 'User-Agent': agent }, signal: AbortSignal.timeout(15000) })
  const body = await response.text()
  console.log(response.status, url, response.headers.get('location') ?? '', agent)
  return { response, body }
}
async function check(url, run) {
  try { await run() } catch (e) { errors.push([url, e.message.slice(0, 200)]) }
}
if (!externalOnly) {
  for (const [start, target] of [
    ['http://lakshyasingh.dev/', base], ['https://lakshyasingh.dev/', base],
    ['http://www.lakshyasingh.dev/', base], [base + 'index.html', base],
    [base + 'projects/fairness-audit/index.html', base + 'projects/fairness-audit/'],
    ['https://lakshyasingh.dev/projects/fairness-audit?probe=1', base + 'projects/fairness-audit/?probe=1'],
  ]) await check(start, async () => {
    let url = start
    const seen = new Set()
    while (url !== target) {
      assert.ok(!seen.has(url) && seen.size < 4, 'Redirect loop/chain')
      seen.add(url)
      const { response } = await request(url)
      assert.ok([301,308].includes(response.status), 'Expected a permanent redirect')
      url = new URL(response.headers.get('location'), url).href
      assert.ok(['www.lakshyasingh.dev', 'lakshyasingh.dev'].includes(new URL(url).host))
    }
  })
  for (const { url, body } of rendered) await check(url, async () => {
    const { response, body: html } = await request(url)
    assert.equal(response.status, 200)
    assert.ok(html.includes('rel="canonical" href="' + url + '"') && html.includes('<main'))
    assert.ok(html.includes(body.match(/<h1\b[^>]*>.*?<\/h1>/s)[0]), 'Different page heading')
    assert.doesNotMatch(response.headers.get('x-robots-tag') || '', /noindex|none/i)
  })
  for (const file of ['robots.txt','sitemap.xml','llms.txt','llms-full.txt']) await check(file, async () => {
    const { response, body } = await request(base + file)
    assert.equal(response.status, 200)
    assert.equal(body.replaceAll('\r','').trim(), (await readFile(join('dist', file), 'utf8')).replaceAll('\r','').trim())
  })
  await check('404', async () => assert.equal((await request(base + 'nonexistent-search-check/')).response.status, 404))
  for (const agent of ['Googlebot','bingbot','OAI-SearchBot','ChatGPT-User','PerplexityBot','Perplexity-User','Claude-SearchBot','Claude-User','DuckDuckBot']) {
    await check(agent, async () => {
      const { response, body } = await request(base, agent)
      assert.equal(response.status, 200)
      assert.ok(body.includes('<main') && body.includes('#person'))
    })
  }
} else {
  const urls = new Set(rendered.flatMap(p => Array.from(p.body.matchAll(/href="(https:\/\/[^"]+)"/g), m => m[1])))
  for (const url of urls) await check(url, async () => {
    const { response } = await request(url)
    assert.equal(response.status, 200, 'Review external response ' + response.status)
  })
}
if (errors.length) {
  console.error('Review required', errors)
  process.exitCode = 1
}
