import { createI18n } from 'vue-i18n'
import en from '@/locales/en.json' with { type: 'json' }
import sr from '@/locales/sr.json' with { type: 'json' }
import { defaultLocale } from './locale'

// A factory, so each prerendered page gets its own instance.
export function createAppI18n(locale = defaultLocale) {
  return createI18n({
    legacy: false,
    locale,
    fallbackLocale: defaultLocale,
    messages: { en, sr },
  })
}
