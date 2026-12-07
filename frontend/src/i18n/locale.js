export const supportedLocales = ['en', 'sr']
// Serbian lives at the bare URLs (/, /programs, /transformations); English under /en.
export const defaultLocale = 'sr'
export const languageTags = { en: 'en', sr: 'sr-Latn' }
// Pages with their own URL. Home also shows the other two as one scrolling page.
export const pages = ['home', 'programs', 'transformations']

export function routeLocale(params) {
  return params?.locale === 'en' ? 'en' : defaultLocale
}

export function localeParams(locale) {
  return { locale: locale === defaultLocale ? '' : locale }
}

export function localePath(locale, page = 'home') {
  const prefix = locale === defaultLocale ? '' : '/' + locale
  return page === 'home' ? prefix || '/' : prefix + '/' + page
}
