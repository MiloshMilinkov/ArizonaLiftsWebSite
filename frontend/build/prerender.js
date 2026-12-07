// Runs after the client and server builds: writes one HTML file per page, so search engines
// and link previews get that page's language, title, description and content without running JS.
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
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

// Cloudflare Pages serves /en from en.html and /en/programs from en/programs.html.
const outputFile = (path) => (path === '/' ? 'index.html' : path.slice(1) + '.html')

for (const locale of ['sr', 'en']) {
  const meta = JSON.parse(readFileSync(join(root, 'src/locales', locale + '.json'), 'utf8')).meta
  for (const page of pages) {
    const path = localePath(locale, page)
    const { html: app, teleports, route } = await render(path)
    if (route !== page) throw new Error('Prerender: ' + path + ' rendered ' + route)
    const metadata = pageMetadata(origin, locale, page, meta)
    let html = replaceOnce(
      template,
      /<html lang="[^"]*">/,
      '<html lang="' + languageTags[locale] + '">',
    )
    html = replaceOnce(
      html,
      /<!-- seo-head -->[\s\S]*?<!-- \/seo-head -->/,
      headHtml(origin, metadata, structuredData(origin, locale, page)),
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
