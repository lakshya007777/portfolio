import assert from 'node:assert/strict'
import { rendered, site } from '../dist-ssr/prerender.js'
import { config } from './config.mjs'

// Run only after deployment, with explicit canonical paths from the release.
const args = process.argv.slice(2)
const send = args.includes('--send')
const paths = [...new Set(args.filter(p => p !== '--send'))]
assert.ok(paths.length > 0 && paths.length <= 10000, 'Supply changed paths, for example /about/ /projects/')
const urls = paths.map(path => {
  assert.match(path, /^\/(?:[a-z0-9-]+\/)*$/, 'Use a local slash-terminated page path')
  return new URL(path, site.url).href
})
const { key } = config()
console.log(send ? 'Checking deployed paths' : 'Dry run. No requests sent.', urls)
if (send) {
  assert.ok(key, 'Set the public INDEXNOW_KEY and rebuild first')
  const keyLocation = site.url + key + '.txt'
  const options = () => ({ redirect: 'error', signal: AbortSignal.timeout(15000) })
  const file = await fetch(keyLocation, options())
  assert.ok(file.ok && (await file.text()).trim() === key, 'Publish and check the key file first')
  for (const url of urls) {
    const response = await fetch(url, options())
    const existing = rendered.find(page => page.url === url)
    if (existing) {
      const html = await response.text()
      assert.ok(response.status === 200 && html.includes('rel="canonical" href="' + url + '"') && html.includes(existing.body), 'Check release at ' + url)
    } else {
      assert.ok([404,410].includes(response.status), 'Deletion must return 404 or 410 at ' + url)
    }
  }
  const result = await fetch('https://api.indexnow.org/indexnow', {
    ...options(), method: 'POST', headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify({ host: new URL(site.url).host, key, keyLocation, urlList: urls }),
  })
  assert.ok([200,202].includes(result.status), 'IndexNow HTTP ' + result.status)
  console.log('IndexNow received the request (HTTP ' + result.status + '). Indexing remains unconfirmed.')
}
