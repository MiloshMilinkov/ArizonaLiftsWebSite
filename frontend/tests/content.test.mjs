import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { getSiteContent } from '../src/content/index.js'
import { clientCards } from '../src/content/clientCards.js'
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

test('the transformations page mixes every photo and message, each shown once', () => {
  const photos = readJson('content/transformations.json')
  const comments = readJson('content/testimonials.json')
  const cards = clientCards(photos, comments)
  const ids = (items) => items.map((item) => item.id)
  assert.deepEqual(ids(cards.flatMap(({ photo }) => photo || [])), ids(photos))
  assert.deepEqual(ids(cards.flatMap(({ comment }) => comment || [])).sort(), ids(comments).sort())
  // Only a photo and a message from the same client may share a card.
  const shared = cards.filter(({ photo, comment }) => photo && comment)
  assert.deepEqual(
    shared.map(({ photo, comment }) => [photo.id, comment.id]),
    [['transformation-5', 'first-month']],
  )
  // "Over 20 kg" follows that card, so it can't pass for the caption of someone else's photo.
  assert.equal(cards[cards.indexOf(shared[0]) + 1].comment.id, 'progress-milestone')
})

test('client cards alternate and keep whatever is left over', () => {
  const order = (photos, messages) =>
    clientCards(
      photos,
      messages.map((id) => ({ id })),
    ).map(({ photo, comment }) => [photo?.id, comment?.id].filter(Boolean).join('+'))
  const [one, two] = [{ id: 'p1' }, { id: 'p2' }]
  assert.deepEqual(order([one, two], ['a']), ['p1', 'a', 'p2'])
  assert.deepEqual(order([one], ['a', 'b', 'c']), ['p1', 'a', 'b', 'c'])
  assert.deepEqual(order([one, { ...two, comment: 'a' }], ['a', 'b']), ['p1', 'b', 'p2+a'])
})

test('titles, headings and intro copy say the training is for women', () => {
  for (const [locale, women] of [
    ['sr', / žen(e|a|ama)\b/],
    ['en', /\bwomen\b/i],
  ]) {
    const { hero, meta, programs, transformations } = readJson('locales/' + locale + '.json')
    const copy = {
      title: meta.home,
      description: meta.description,
      programsTitle: meta.programs,
      programsDescription: meta.programsDescription,
      transformationsDescription: meta.transformationsDescription,
      hero: hero.eyebrow,
      programsHeading: programs.goals + ' ' + programs.forward,
      inPerson: programs.personalDescription,
      transformationsIntro: transformations.description,
      intro: getSiteContent(locale).profile.description,
      about: readJson('content/coaching.' + locale + '.json').about[0],
    }
    for (const [name, text] of Object.entries(copy)) assert.match(text, women, locale + ' ' + name)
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
