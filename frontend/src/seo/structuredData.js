import { socialLinks, contactLinks } from '../config/site.js'
import { localePath } from '../i18n/locale.js'
import en from '../locales/en.json' with { type: 'json' }
import sr from '../locales/sr.json' with { type: 'json' }
import coachingEn from '../content/coaching.en.json' with { type: 'json' }
import coachingSr from '../content/coaching.sr.json' with { type: 'json' }

const copy = {
  sr: {
    jobTitle: 'Personalni trener i online fitnes trener',
    knowsAbout: ['Trening snage', 'Mršavljenje', 'Online trening', 'Personalni trening'],
    credential: 'Licenca fitnes trenera',
    online: {
      name: 'Online trening za žene sa personalnim trenerom',
      description:
        'Personalizovan plan treninga i ishrane u aplikaciji, provera tehnike putem snimaka i nedeljno praćenje napretka.',
    },
    personal: {
      name: 'Personalni treninzi za žene uživo',
      description:
        'Treninzi uživo sa Kristinom, uz plan prilagođen iskustvu i ciljevima i vođenje kroz tehniku vežbi.',
    },
  },
  en: {
    jobTitle: 'Personal trainer and online fitness coach',
    knowsAbout: [
      'Strength training',
      'Weight loss',
      'Online fitness coaching',
      'Personal training',
    ],
    credential: 'Licensed fitness trainer',
    online: {
      name: 'Online fitness coaching for women',
      description:
        'A personalized training and nutrition plan in an app, video technique reviews and weekly progress check-ins.',
    },
    personal: {
      name: 'In-person personal training for women',
      description:
        'Training sessions with Kristina, with a plan built around your experience and goals and hands-on technique coaching.',
    },
  },
}

// In-person training happens in these parts of Belgrade; online coaching covers all of Serbia.
export const trainingAreas = ['Novi Beograd', 'Zemun']

// JSON-LD for one page: who Kristina is, what she offers and where.
export function structuredData(origin, locale, page) {
  const language = locale === 'en' ? 'en' : 'sr'
  const text = copy[language]
  const id = (fragment) => origin + '/#' + fragment
  const pageUrl = origin + localePath(language, page)
  const { nav, meta } = language === 'en' ? en : sr
  const { faq } = language === 'en' ? coachingEn : coachingSr
  const webPage = {
    '@type': 'WebPage',
    '@id': pageUrl + '#webpage',
    name: meta[page],
    url: pageUrl,
    inLanguage: language === 'en' ? 'en' : 'sr-Latn',
    isPartOf: { '@id': id('website') },
    about: { '@id': id('kristina') },
  }
  if (page !== 'home') {
    webPage.breadcrumb = {
      '@type': 'BreadcrumbList',
      itemListElement: ['home', page].map((name, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: nav[name],
        item: origin + localePath(language, name),
      })),
    }
  }
  // The same questions are also on home. Mark up only the programs FAQ per language.
  if (page === 'programs') {
    webPage.hasPart = {
      '@type': 'FAQPage',
      '@id': pageUrl + '#faq-title',
      mainEntity: faq.map(({ q, a }) => ({
        '@type': 'Question',
        name: q,
        acceptedAnswer: { '@type': 'Answer', text: a },
      })),
    }
  }
  const serbia = { '@type': 'Country', name: 'Serbia' }
  const belgrade = {
    '@type': 'City',
    name: 'Belgrade',
    alternateName: 'Beograd',
    containedInPlace: serbia,
  }
  const belgradeAreas = [
    belgrade,
    ...trainingAreas.map((name) => ({
      '@type': 'AdministrativeArea',
      name,
      containedInPlace: belgrade,
    })),
  ]
  const service = (key, serviceType, areaServed) => ({
    '@type': 'Service',
    '@id': id(key + '-' + language),
    name: text[key].name,
    description: text[key].description,
    serviceType,
    provider: { '@id': id('kristina') },
    areaServed,
    url: origin + localePath(language, 'programs'),
  })
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': id('website'),
        url: origin + '/',
        name: 'Arizona Lifts',
        // The one-word spelling from Instagram and TikTok, as a backup site name for Google.
        alternateName: 'ArizonaLifts',
        inLanguage: ['sr-Latn', 'en'],
        publisher: { '@id': id('organization') },
      },
      webPage,
      {
        '@type': 'Organization',
        '@id': id('organization'),
        name: 'Arizona Lifts',
        url: origin + '/',
        email: contactLinks.email,
        areaServed: serbia,
        sameAs: Object.values(socialLinks),
      },
      {
        '@type': 'Person',
        '@id': id('kristina'),
        name: 'Kristina Arizanović',
        worksFor: { '@id': id('organization') },
        sameAs: Object.values(socialLinks),
        jobTitle: text.jobTitle,
        url: origin + '/',
        image: origin + '/og-image.jpg',
        email: contactLinks.email,
        workLocation: belgrade,
        knowsLanguage: ['sr', 'en'],
        knowsAbout: text.knowsAbout,
        hasCredential: {
          '@type': 'EducationalOccupationalCredential',
          credentialCategory: text.credential,
          recognizedBy: { '@type': 'Organization', name: 'Savez za fitnes i rekreaciju Srbije' },
        },
        makesOffer: [
          { '@type': 'Offer', itemOffered: { '@id': id('online-' + language) } },
          { '@type': 'Offer', itemOffered: { '@id': id('personal-' + language) } },
        ],
      },
      service('online', 'Online personal training', serbia),
      service('personal', 'Personal training', belgradeAreas),
    ],
  }
}
