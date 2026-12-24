import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { headHtml, normalizeOrigin, pageMetadata, sitemapXml } from '../src/seo/metadata.js'
import { structuredData } from '../src/seo/structuredData.js'
import { siteOrigin } from '../src/config/seo.js'
import { seoFiles } from '../build/seo.js'
import { localeParams, localePath, pages, routeLocale } from '../src/i18n/locale.js'

test('Serbian is the default at the bare URL and English lives under /en', () => {
  assert.equal(localePath('sr'), '/')
  assert.equal(localePath('en'), '/en')
  assert.deepEqual(localeParams('sr'), { locale: '' })
  assert.deepEqual(localeParams('en'), { locale: 'en' })
  assert.equal(routeLocale({ locale: 'en' }), 'en')
  for (const params of [{ locale: '' }, { locale: undefined }, {}, undefined])
    assert.equal(routeLocale(params), 'sr')
})

const metaFor = (locale) =>
  JSON.parse(readFileSync(new URL('../src/locales/' + locale + '.json', import.meta.url))).meta

test('each page has its own path, canonical, title and description in both languages', () => {
  assert.deepEqual(pages, ['home', 'programs', 'transformations'])
  for (const [locale, prefix] of [
    ['en', '/en'],
    ['sr', ''],
  ]) {
    const messages = metaFor(locale)
    const titles = new Set()
    for (const page of pages) {
      const path = page === 'home' ? prefix || '/' : prefix + '/' + page
      assert.equal(localePath(locale, page), path)
      const meta = pageMetadata(siteOrigin, locale, page, messages)
      assert.equal(meta.canonical, siteOrigin + path)
      assert.ok(meta.title && meta.title.length <= 60, locale + ' ' + page + ' title')
      assert.ok(meta.description && meta.description.length <= 160, locale + ' ' + page)
      titles.add(meta.title)
      assert.deepEqual(meta.alternates, [
        { language: 'en', href: siteOrigin + localePath('en', page) },
        { language: 'sr', href: siteOrigin + localePath('sr', page) },
        { language: 'x-default', href: siteOrigin + localePath('sr', page) },
      ])
    }
    assert.equal(titles.size, pages.length)
    assert.ok(pageMetadata(siteOrigin, locale, 'home', messages).description.includes('Kristin'))
  }
})

test('Serbian titles use the words people search for', () => {
  const meta = metaFor('sr')
  assert.match(meta.home, /personalni trener za žene/i)
  assert.match(meta.home, /Beograd/)
  assert.match(meta.home, /online/i)
  assert.match(meta.programs, /online trening za žene/i)
  assert.match(meta.description, /Novi Beograd/)
  assert.match(meta.description, /Zemun/)
  assert.match(metaFor('en').home, /Belgrade/)
  // Serbians search "online", not the transcribed "onlajn".
  for (const file of ['locales/sr.json', 'content/sr.json', 'content/coaching.sr.json'])
    assert.doesNotMatch(readFileSync(new URL('../src/' + file, import.meta.url), 'utf8'), /onlajn/i)
})

test('home descriptions repeat the facts shown on the page', () => {
  for (const locale of ['sr', 'en']) {
    const { facts, meta } = JSON.parse(
      readFileSync(new URL('../src/locales/' + locale + '.json', import.meta.url)),
    )
    for (const fact of ['people', 'years'])
      assert.ok(meta.description.includes(facts[fact].value), locale + ' ' + fact)
  }
})

test('every icon linked from index.html exists', () => {
  const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8')
  const icons = [...html.matchAll(/rel="(?:apple-touch-)?icon" href="([^"]+)"/g)]
  assert.equal(icons.length, 4)
  for (const [, href] of icons)
    assert.ok(readFileSync(new URL('../public' + href, import.meta.url)).length, href)
})

test('prerendered head tags carry the page language, escape text and embed safe JSON-LD', () => {
  const meta = pageMetadata(siteOrigin, 'sr', 'programs', {
    programs: 'A "quoted" <title> & more',
    programsDescription: 'Opis',
  })
  const head = headHtml(siteOrigin, meta, { text: '</script><script>alert(1)</script>' })
  assert.ok(head.includes('<title>A &quot;quoted&quot; &lt;title&gt; &amp; more</title>'))
  assert.ok(head.includes('<link rel="canonical" href="' + siteOrigin + '/programs"'))
  assert.ok(head.includes('hreflang="en" href="' + siteOrigin + '/en/programs"'))
  assert.ok(head.includes('property="og:locale" content="sr_RS"'))
  assert.ok(head.includes('property="og:url" content="' + siteOrigin + '/programs"'))
  assert.ok(
    head.includes('name="twitter:title" content="A &quot;quoted&quot; &lt;title&gt; &amp; more"'),
  )
  assert.ok(head.includes('name="twitter:image" content="' + siteOrigin + '/og-image-sr.jpg"'))
  assert.ok(!head.includes('</script><script>'))
  assert.equal((head.match(/<\/script>/g) || []).length, 1)
})

test('localized breadcrumbs follow the page hierarchy and FAQs match the programs copy', () => {
  for (const locale of ['sr', 'en']) {
    const { faq } = JSON.parse(
      readFileSync(new URL('../src/content/coaching.' + locale + '.json', import.meta.url)),
    )
    for (const page of pages) {
      const graph = structuredData(siteOrigin, locale, page)['@graph']
      const organization = graph.find((node) => node['@type'] === 'Organization')
      assert.equal(organization.name, 'Arizona Lifts')
      assert.equal(graph.find((node) => node['@type'] === 'WebSite').alternateName, 'ArizonaLifts')
      assert.equal(
        graph.find((node) => node['@type'] === 'WebSite').publisher['@id'],
        organization['@id'],
      )
      const { breadcrumb, hasPart } = graph.find((node) => node['@type'] === 'WebPage')
      if (page === 'home') assert.equal(breadcrumb, undefined)
      else {
        assert.equal(breadcrumb['@type'], 'BreadcrumbList')
        assert.deepEqual(
          breadcrumb.itemListElement.map(({ position, item }) => [position, item]),
          [
            [1, siteOrigin + localePath(locale)],
            [2, siteOrigin + localePath(locale, page)],
          ],
        )
      }
      if (page !== 'programs') assert.equal(hasPart, undefined)
      else {
        assert.equal(hasPart['@type'], 'FAQPage')
        assert.deepEqual(
          hasPart.mainEntity.map((item) => [item.name, item.acceptedAnswer.text]),
          faq.map(({ q, a }) => [q, a]),
        )
      }
    }
  }
})

test('missing pages are excluded from indexing and have no canonical or structured data', () => {
  const head = headHtml(siteOrigin, { title: 'Page not found', noindex: true })
  assert.match(head, /name="robots" content="noindex"/)
  assert.doesNotMatch(head, /canonical|ld\+json|hreflang/)
  assert.doesNotMatch(sitemapXml(siteOrigin), /404/)
})

test('structured data describes Kristina, her credential and services in Serbia, per language', () => {
  for (const locale of ['sr', 'en']) {
    const graph = structuredData(siteOrigin, locale, 'programs')['@graph']
    const person = graph.find((node) => node['@type'] === 'Person')
    assert.equal(person.name, 'Kristina Arizanović')
    assert.equal(person.hasCredential.recognizedBy.name, 'Savez za fitnes i rekreaciju Srbije')
    const services = graph.filter((node) => node['@type'] === 'Service')
    assert.equal(services.length, 2)
    const [online, personal] = services
    assert.equal(online.areaServed.name, 'Serbia')
    // In-person training is in Belgrade: New Belgrade and Zemun.
    assert.deepEqual(
      personal.areaServed.map((place) => place.name),
      ['Belgrade', 'Novi Beograd', 'Zemun'],
    )
    assert.equal(person.workLocation.name, 'Belgrade')
    for (const service of services) {
      assert.equal(service.provider['@id'], person['@id'])
      assert.ok(person.makesOffer.some((offer) => offer.itemOffered['@id'] === service['@id']))
    }
    const page = graph.find((node) => node['@type'] === 'WebPage')
    assert.equal(page.url, siteOrigin + localePath(locale, 'programs'))
  }
})

test('origin validation prevents malformed canonical and sitemap URLs', () => {
  assert.equal(normalizeOrigin(siteOrigin + '/'), siteOrigin)
  for (const bad of [
    'http://example.com',
    'https://example.com/path',
    'https://example.com/?a=1',
    'https://user:pass@example.com',
  ])
    assert.throws(() => normalizeOrigin(bad))
})

test('build emits a sitemap with every page in both languages and a discoverable robots file', () => {
  const output = []
  seoFiles().generateBundle.call({ emitFile: (file) => output.push(file) })
  const sitemap = output.find((file) => file.fileName === 'sitemap.xml').source
  assert.equal(sitemap, sitemapXml(siteOrigin))
  assert.equal((sitemap.match(/<loc>/g) || []).length, 6)
  for (const locale of ['sr', 'en'])
    for (const page of pages)
      assert.ok(sitemap.includes('<loc>' + siteOrigin + localePath(locale, page) + '</loc>'))
  assert.ok(!sitemap.includes('/sr'))
  const robots = output.find((file) => file.fileName === 'robots.txt').source
  assert.ok(robots.includes('Allow: /'))
  assert.ok(robots.includes('Sitemap: ' + siteOrigin + '/sitemap.xml'))
  const redirects = readFileSync(new URL('../public/_redirects', import.meta.url), 'utf8')
  const rules = redirects
    .split('\n')
    .filter((line) => line.trim() && !line.startsWith('#'))
    .map((line) => line.trim().split(/\s+/))
  assert.ok(!rules.some(([from]) => from === '/*'))
  assert.deepEqual(rules, [
    ['/sr', '/', '301'],
    ['/sr/*', '/:splat', '301'],
  ])
})
