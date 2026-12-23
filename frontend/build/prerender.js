// Runs after the client and server builds: writes one HTML file per page, so search engines
// and link previews get that page's language, title, description and content without running JS.
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { headHtml, normalizeOrigin, pageMetadata } from '../src/seo/metadata.js'
import { structuredData } from '../src/seo/structuredData.js'
import { siteOrigin } from '../src/config/seo.js'
import { languageTags, localePath, pages } from '../src/i18n/locale.js'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const dist = join(root, 'dist')
const serverBuild = join(root, '.ssr')
const origin = normalizeOrigin(siteOrigin)
const template = readFileSync(join(dist, 'index.html'), 'utf8')
const { render } = await import(pathToFileURL(join(serverBuild, 'entry-server.js')).href)

function replaceOnce(html, pattern, replacement) {
  const matches = html.match(new RegExp(pattern.source, 'g')) || []
  if (matches.length !== 1) throw new Error('Prerender: expected one match for ' + pattern)
  return html.replace(pattern, () => replacement)
}

// Serbian headings and text need š, đ, č, ć and ž, which are in separate font files. Without a
// preload the browser finds them only after the CSS, and those letters flash in a fallback font.
const languageFonts = {
  sr: ['/fonts/anton-v27-latin-ext.woff2', '/fonts/dm-sans-v17-latin-ext.woff2'],
  en: [],
}
function fontPreloads(locale) {
  return languageFonts[locale].map((href) => {
    if (!existsSync(join(dist, href))) throw new Error('Prerender: missing font ' + href)
    return (
      '<link rel="preload" href="' + href + '" as="font" type="font/woff2" crossorigin />\n    '
    )
  })
}

// Cloudflare Pages serves /en from en.html and /en/programs from en/programs.html.
const outputFile = (path) => (path === '/' ? 'index.html' : path.slice(1) + '.html')

for (const locale of ['sr', 'en']) {
  const { meta, common } = JSON.parse(
    readFileSync(join(root, 'src/locales', locale + '.json'), 'utf8'),
  )
  for (const page of [...pages, 'notFound']) {
    const missing = page === 'notFound'
    const path = localePath(locale, missing ? '404' : page)
    const { html: app, teleports, route } = await render(path)
    if (route !== page) throw new Error('Prerender: ' + path + ' rendered ' + route)
    const metadata = missing
      ? { title: common.notFound, noindex: true }
      : pageMetadata(origin, locale, page, meta)
    const graph = missing ? null : structuredData(origin, locale, page)
    if ((app.match(/<h1\b/g) || []).length !== 1) throw new Error('Expected one h1 at ' + path)
    let previous = 0
    for (const [, level] of app.matchAll(/<h([1-6])\b/g)) {
      if (Number(level) > previous + 1) throw new Error('Skipped heading level at ' + path)
      previous = Number(level)
    }
    let html = replaceOnce(
      template,
      /<html lang="[^"]*">/,
      '<html lang="' + languageTags[locale] + '">',
    )
    html = replaceOnce(
      html,
      /<!-- seo-head -->[\s\S]*?<!-- \/seo-head -->/,
      fontPreloads(locale).join('') + headHtml(origin, metadata, graph),
    )
    html = replaceOnce(html, /<div id="app"><\/div>/, '<div id="app">' + app + '</div>')
    // Vue hydrates <Teleport to="body"> content from the start of <body>.
    html = replaceOnce(html, /<body>/, '<body>' + (teleports.body || ''))
    const file = join(dist, outputFile(path))
    mkdirSync(dirname(file), { recursive: true })
    writeFileSync(file, html)
    console.log('prerendered', path, '->', outputFile(path))
  }
}
rmSync(serverBuild, { recursive: true, force: true })
