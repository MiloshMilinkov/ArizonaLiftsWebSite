import { localePath, pages } from '../i18n/locale.js'

export const shareImage = {
  path: { en: '/og-image-en.jpg', sr: '/og-image-sr.jpg' },
  width: 1200,
  height: 630,
  alt: {
    en: 'Kristina Arizanović, personal trainer in Belgrade, standing in the gym',
    sr: 'Kristina Arizanović, personalni trener u Beogradu, u teretani',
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

// Use one set of tags for prerendering and route changes.
function pageTags(origin, metadata) {
  if (metadata.noindex) return [['meta', { name: 'robots', content: 'noindex' }]]
  const { language, title, description, canonical, alternates } = metadata
  const image = origin + shareImage.path[language]
  const imageAlt = shareImage.alt[language]
  const og = {
    type: 'website',
    site_name: 'Arizona Lifts',
    title,
    description,
    url: canonical,
    image,
    'image:width': shareImage.width,
    'image:height': shareImage.height,
    'image:alt': imageAlt,
    locale: ogLocales[language],
    'locale:alternate': ogLocales[language === 'en' ? 'sr' : 'en'],
  }
  const twitter = { card: 'summary_large_image', title, description, image, 'image:alt': imageAlt }
  return [
    ['meta', { name: 'description', content: description }],
    ['link', { rel: 'canonical', href: canonical }],
    ...alternates.map(({ language, href }) => [
      'link',
      { rel: 'alternate', hreflang: language, href },
    ]),
    ...Object.entries(og).map(([key, content]) => ['meta', { property: 'og:' + key, content }]),
    ...Object.entries(twitter).map(([key, content]) => [
      'meta',
      { name: 'twitter:' + key, content },
    ]),
  ]
}

export function applyMetadata(origin, metadata, structuredData, doc = document) {
  doc.title = metadata.title
  for (const previous of doc.head.querySelectorAll('[data-page]')) previous.remove()
  for (const [tag, attributes] of pageTags(origin, metadata)) {
    const element = doc.createElement(tag)
    element.setAttribute('data-page', '')
    for (const [key, value] of Object.entries(attributes)) element.setAttribute(key, value)
    doc.head.appendChild(element)
  }
  if (structuredData) {
    const script = doc.createElement('script')
    script.type = 'application/ld+json'
    script.setAttribute('data-page', '')
    script.textContent = JSON.stringify(structuredData)
    doc.head.appendChild(script)
  }
}

const escapeAttribute = (value) =>
  String(value)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')

export function headHtml(origin, metadata, structuredData) {
  const tags = pageTags(origin, metadata).map(([tag, attributes]) => {
    const attrs = Object.entries(attributes).map(
      ([key, value]) => key + '="' + escapeAttribute(value) + '"',
    )
    return '<' + tag + ' ' + attrs.join(' ') + ' data-page />'
  })
  if (structuredData) {
    const json = JSON.stringify(structuredData).replace(/</g, '\\u003c')
    tags.push('<script type="application/ld+json" data-page>' + json + '</script>')
  }
  return ['<title>' + escapeAttribute(metadata.title) + '</title>', ...tags].join('\n    ')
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
