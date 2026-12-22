import assert from 'node:assert/strict'

const list = value => [].concat(value ?? [])
const types = node => list(node['@type'])

// An optional local copy of Schema.org's published JSON-LD vocabulary enables
// checks against inherited domains and object ranges without network requests.
function vocabulary(data) {
  const terms = new Map(data['@graph'].map(term => [term['@id'], term]))
  function ancestors(type, found = new Set()) {
    if (found.has(type)) return found
    const term = terms.get(type)
    assert.ok(term && list(term['@type']).includes('rdfs:Class'), 'Unknown type ' + type)
    found.add(type)
    for (const parent of list(term['rdfs:subClassOf'])) {
      if (parent['@id'].startsWith('schema:')) ancestors(parent['@id'], found)
    }
    return found
  }
  function matches(node, allowed) {
    return types(node).some(t => {
      const hierarchy = ancestors('schema:' + t)
      return !allowed.length || allowed.some(v => hierarchy.has(v['@id']))
    })
  }
  return (node, key, values) => {
    const property = terms.get('schema:' + key)
    assert.ok(property && list(property['@type']).includes('rdf:Property'), 'Unknown property ' + key)
    assert.ok(matches(node, list(property['schema:domainIncludes'])), types(node) + '.' + key + ' domain')
    for (const v of values) if (typeof v === 'object') {
      assert.ok(matches(v, list(property['schema:rangeIncludes'])), key + ' range does not include ' + types(v))
    }
  }
}

export function checkGraph(graph, { url, path, site, title, description, vocab }) {
  assert.equal(graph['@context'], 'https://schema.org')
  const entries = graph['@graph']
  const nodes = new Map(entries.map(n => [n['@id'], n]))
  assert.equal(nodes.size, entries.length, 'Duplicate graph identifier at ' + path)
  const personId = site.url + '#person'
  const pageId = url + '#page'
  const person = nodes.get(personId)
  const page = nodes.get(pageId)
  assert.equal(entries.filter(n => types(n).includes('Person')).length, 1)
  assert.equal(person['@type'], 'Person')
  assert.equal(person.name, site.displayName)
  assert.equal(person.url, site.url + 'about/')
  assert.equal([person.givenName, person.additionalName, person.familyName].join(' '), person.name)
  assert.equal([person.givenName, person.familyName].join(' '), site.alternateName)
  assert.deepEqual(list(person.alternateName), [site.alternateName, site.handle])
  assert.ok(person.disambiguatingDescription.includes('@' + site.handle))
  assert.equal(person.homeLocation.name, site.hometown)
  assert.equal(person.affiliation.name, site.education.college)
  assert.equal(person.affiliation.url, site.education.collegeUrl)
  assert.deepEqual(person.sameAs, [site.github, site.linkedin, site.instagram])
  assert.equal(page.url, url)
  assert.equal(page.name, title)
  assert.equal(page.description, description)
  assert.equal(page.isPartOf['@id'], site.url + '#website')
  const website = nodes.get(page.isPartOf['@id'])
  assert.equal(website.name, site.alternateName)
  assert.equal(website.url, site.url)
  assert.ok(list(website.alternateName).includes(site.displayName))
  assert.equal(website.publisher['@id'], personId)
  if (path === '/' || path === '/about/') {
    assert.ok(types(page).includes('ProfilePage'))
    assert.equal(page.mainEntity['@id'], personId)
  }
  if (path !== '/') {
    const trail = nodes.get(page.breadcrumb['@id'])
    assert.equal(trail['@type'], 'BreadcrumbList')
    assert.equal(trail.itemListElement[0].name, website.name)
    assert.equal(trail.itemListElement[0].item, site.url)
    trail.itemListElement.forEach((item, i) => assert.equal(item.position, i + 1))
    assert.equal(trail.itemListElement.at(-1).item, url)
  }
  if (path.startsWith('/projects/') && path !== '/projects/' || path === '/blog/') {
    const article = nodes.get(page.mainEntity['@id'])
    assert.equal(article['@type'], path === '/blog/' ? 'BlogPosting' : 'Article')
    assert.equal(article.mainEntityOfPage['@id'], pageId)
    assert.equal(nodes.get(article.about['@id'])['@type'], 'SoftwareSourceCode')
    assert.ok(article.headline && article.image && Date.parse(article.dateModified))
  }
  const checkTerms = vocab && vocabulary(vocab)
  function walk(node) {
    assert.ok(types(node).length, 'Missing type at ' + url)
    for (const [key, raw] of Object.entries(node)) {
      if (key.startsWith('@')) continue
      const values = list(raw).map(v => {
        assert.ok(v != null && v !== '', 'Empty ' + key)
        if (typeof v !== 'object') return v
        if (v['@id']) {
          assert.ok(nodes.has(v['@id']), 'Dangling reference ' + v['@id'])
          return nodes.get(v['@id'])
        }
        walk(v)
        return v
      })
      if (checkTerms) checkTerms(node, key, values)
    }
  }
  for (const node of entries) {
    assert.ok(node['@id'].startsWith(site.url))
    if (node['@type'] === 'SoftwareSourceCode' && node.contributor) {
      assert.equal(node.contributor['@id'], personId)
      assert.equal(node.author, undefined)
    } else if (node !== person && node['@type'] !== 'BreadcrumbList') {
      assert.equal(node.author['@id'], personId)
    }
    walk(node)
  }
}
