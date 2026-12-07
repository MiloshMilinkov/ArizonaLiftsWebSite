import { localePath, pages } from '../i18n/locale.js'

export const shareImage = {
  path: '/og-image.jpg',
  width: 1200,
  height: 630,
  alt: {
    en: 'Kristina Arizanović coaching a client through a suspension-strap exercise',
    sr: 'Kristina Arizanović vodi klijenta kroz vežbu na trakama za suspenzioni trening',
  },
}
const ogLocales = { en: 'en_US', sr: 'sr_RS' }

export function normalizeOrigin(value) {
  const url = new URL(value)
  if (
    url.protocol !== 'https:' ||
    url.username ||
    url.password ||
    url.pathname !== '/' ||
    url.search ||
    url.hash
  )
    throw new Error('The site origin must be an HTTPS origin without a path, query or credentials.')
  return url.origin
}

// `meta` is the locale file's "meta" block: a title and description per page.
export function pageMetadata(origin, locale, page, meta) {
  const language = locale === 'en' ? 'en' : 'sr'
  return {
    language,
    title: meta[page],
    description: meta[page === 'home' ? 'description' : page + 'Description'],
    canonical: origin + localePath(language, page),
    alternates: [
      { language: 'en', href: origin + localePath('en', page) },
      { language: 'sr', href: origin + localePath('sr', page) },
      // The bare URLs are the Serbian default.
      { language: 'x-default', href: origin + localePath('sr', page) },
    ],
  }
}

export function applyMetadata(metadata, doc = document) {
  doc.title = metadata.title
  function upsert(selector, tag, attributes) {
    const matches = [...doc.head.querySelectorAll(selector)]
    const element = matches.shift() || doc.head.appendChild(doc.createElement(tag))
    matches.forEach((duplicate) => duplicate.remove())
    for (const [key, value] of Object.entries(attributes)) element.setAttribute(key, value)
  }
  upsert('meta[name="description"]', 'meta', { name: 'description', content: metadata.description })
  upsert('link[rel="canonical"]', 'link', { rel: 'canonical', href: metadata.canonical })
  for (const alternate of metadata.alternates)
    upsert('link[rel="alternate"][hreflang="' + alternate.language + '"]', 'link', {
      rel: 'alternate',
      hreflang: alternate.language,
      href: alternate.href,
    })
}

const escapeAttribute = (value) =>
  String(value)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')

// The <head> tags of one prerendered page, read by crawlers and link previews without JS.
export function headHtml(origin, metadata, structuredData) {
  const { language } = metadata
  const other = language === 'en' ? 'sr' : 'en'
  const meta = (key, name, content) =>
    '<meta ' + key + '="' + name + '" content="' + escapeAttribute(content) + '" />'
  return [
    '<title>' + escapeAttribute(metadata.title) + '</title>',
    meta('name', 'description', metadata.description),
    '<link rel="canonical" href="' + escapeAttribute(metadata.canonical) + '" />',
    ...metadata.alternates.map(
      (alternate) =>
        '<link rel="alternate" hreflang="' +
        alternate.language +
        '" href="' +
        escapeAttribute(alternate.href) +
        '" />',
    ),
    meta('property', 'og:type', 'website'),
    meta('property', 'og:site_name', 'Arizona Lifts'),
    meta('property', 'og:title', metadata.title),
    meta('property', 'og:description', metadata.description),
    meta('property', 'og:url', metadata.canonical),
    meta('property', 'og:image', origin + shareImage.path),
    meta('property', 'og:image:width', shareImage.width),
    meta('property', 'og:image:height', shareImage.height),
    meta('property', 'og:image:alt', shareImage.alt[language]),
    meta('property', 'og:locale', ogLocales[language]),
    meta('property', 'og:locale:alternate', ogLocales[other]),
    meta('name', 'twitter:card', 'summary_large_image'),
    '<script type="application/ld+json">' +
      // "<" escaped as a JSON unicode escape so text can never close the script element.
      JSON.stringify(structuredData).replace(/</g, () => String.fromCharCode(92) + 'u003c') +
      '</script>',
  ].join('\n    ')
}

export function sitemapXml(origin) {
  const urls = pages.flatMap((page) =>
    ['sr', 'en'].map((locale) => origin + localePath(locale, page)),
  )
  return (
    '<?xml version="1.0" encoding="UTF-8"?>\n' +
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    urls.map((url) => '  <url><loc>' + url + '</loc></url>').join('\n') +
    '\n</urlset>\n'
  )
}
