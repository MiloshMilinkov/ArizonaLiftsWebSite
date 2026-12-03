export const supportedLocales = ['en', 'sr']
// Serbian lives at the bare URLs (/, /programs, /transformations); English under /en.
export const defaultLocale = 'sr'
export const languageTags = { en: 'en', sr: 'sr-Latn' }

export function routeLocale(params) {
  return params?.locale === 'en' ? 'en' : defaultLocale
}

export function localeParams(locale) {
  return { locale: locale === defaultLocale ? '' : locale }
}

export function localePath(locale) {
  return locale === defaultLocale ? '/' : '/' + locale
}
