import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { getSiteContent } from '../src/content/index.js'
import { contactLinks, emailLink } from '../src/config/site.js'

const readJson = (path) => JSON.parse(readFileSync(new URL('../src/' + path, import.meta.url)))

test('every client quote is a verbatim part of the full message', () => {
  const comments = readJson('content/testimonials.json')
  assert.ok(comments.some((comment) => comment.id === 'progress-milestone'))
  for (const comment of comments)
    for (const locale of ['en', 'sr']) {
      const { title, quote, text } = comment[locale]
      assert.ok(title && quote, comment.id)
      assert.ok(text.includes(quote), comment.id + ' ' + locale)
    }
})

test('trainer facts match the about copy', () => {
  const about = {
    sr: ['više od tri godine', 'više od 100'],
    en: ['over three years', 'more than 100'],
  }
  for (const [locale, phrases] of Object.entries(about)) {
    const text = readJson('content/coaching.' + locale + '.json').about.join(' ')
    for (const phrase of phrases) assert.ok(text.includes(phrase), locale + ' ' + phrase)
    const { facts } = readJson('locales/' + locale + '.json')
    assert.equal(facts.people.value, '100+')
    assert.match(facts.years.value, /^3\+/)
  }
})

test('the FAQ names the contact buttons as they appear on the packages', () => {
  for (const locale of ['en', 'sr']) {
    const { contact } = readJson('locales/' + locale + '.json')
    const answers = readJson('content/coaching.' + locale + '.json').faq.map(({ a }) => a)
    assert.ok(
      answers.some((a) => a.includes(contact.instagramMessage) && a.includes(contact.email)),
      locale,
    )
  }
})

test('packages, FAQ and disclaimer speak in the first person', () => {
  for (const locale of ['en', 'sr']) {
    const { nutrition } = readJson('locales/' + locale + '.json')
    const { faq } = readJson('content/coaching.' + locale + '.json')
    for (const copy of [getSiteContent(locale).programs, faq, nutrition])
      assert.doesNotMatch(JSON.stringify(copy), /Kristin/, locale)
  }
})

test('contact links open a message, and the email carries an escaped subject and questions', () => {
  assert.match(contactLinks.instagramMessage, /^https:\/\/ig\.me\/m\//)
  assert.equal(
    emailLink('A & B?', 'Goal:\nWhere?'),
    'mailto:' + contactLinks.email + '?subject=A%20%26%20B%3F&body=Goal%3A%0D%0AWhere%3F',
  )
  for (const locale of ['en', 'sr'])
    assert.equal(readJson('locales/' + locale + '.json').contact.emailBody.match(/: \n/g).length, 3)
})

test('both languages preserve online and personal mentorship content', () => {
  for (const locale of ['en', 'sr']) {
    const content = getSiteContent(locale)
    assert.ok(content.profile.description)
    assert.ok(content.profile.quote)
    assert.deepEqual(
      content.programs.map((p) => p.id),
      ['basic', 'advanced', 'premium', 'personal-mentorship'],
    )
    assert.deepEqual(
      content.programs.map((p) => p.type),
      ['online', 'online', 'online', 'personal'],
    )
    assert.equal(content.programs[0].features.length, 10)
    assert.equal(content.programs[1].features.length, 4)
    assert.deepEqual(
      content.programs.filter((p) => p.featured).map((p) => p.id),
      ['advanced'],
    )
    assert.equal(content.programs[2].features.length, 5)
    assert.ok(content.programs.every((p) => !Object.hasOwn(p, 'price')))
    // Basic and Premium show their main benefits first and fold the rest.
    assert.deepEqual(
      content.programs.map((p) => p.mainFeatures),
      [4, undefined, 2, undefined],
    )
  }
})

test('content selection switches languages synchronously and falls back safely', () => {
  const english = getSiteContent('en')
  const serbian = getSiteContent('sr')
  assert.notEqual(english.profile.description, serbian.profile.description)
  assert.notEqual(english.programs[0].description, serbian.programs[0].description)
  assert.equal(getSiteContent('unsupported'), english)
  assert.equal(getSiteContent('toString'), english)
  assert.equal(getSiteContent('en'), english)
})

test('content remains available with network access disabled', () => {
  const originalFetch = globalThis.fetch
  globalThis.fetch = () => {
    throw new Error('Unexpected network request')
  }
  try {
    assert.equal(getSiteContent('en').programs[0].name, 'Basic')
    assert.equal(getSiteContent('sr').programs[1].name, 'Advanced')
  } finally {
    globalThis.fetch = originalFetch
  }
})
