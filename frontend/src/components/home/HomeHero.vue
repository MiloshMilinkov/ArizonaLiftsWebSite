<script setup>
import { Dumbbell, UserRound } from '@lucide/vue'
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { heroCtaVisible } from '@/composables/useHeroCta'
import { localeParams } from '@/i18n/locale'
const { t, locale } = useI18n()
import HeroSlideshow from './HeroSlideshow.vue'

const cta = ref(null)
let observer
onMounted(() => {
  observer = new IntersectionObserver((entries) => {
    heroCtaVisible.value = entries.at(-1).isIntersecting
  })
  observer.observe(cta.value.$el)
})
onBeforeUnmount(() => {
  observer?.disconnect()
  heroCtaVisible.value = true
})
</script>

<template>
  <section class="hero">
    <div class="hero-copy">
      <div class="eyebrow"><span class="dot"></span> {{ t('hero.eyebrow') }}</div>
      <!-- data-nosnippet: Google would otherwise open its preview text with the slogan. -->
      <h1 class="hero-heading">
        <span data-nosnippet
          >{{ t('hero.line1') }}<br />{{ t('hero.line2') }}<br /><em>{{
            t('hero.line3')
          }}</em></span
        >
      </h1>
      <p class="hero-description">
        {{ t('hero.description') }}
      </p>
      <RouterLink
        ref="cta"
        class="button primary hero-program-cta"
        :to="{ name: 'home', params: localeParams(locale), hash: '#programs' }"
        >{{ t('hero.program') }}
        <Dumbbell class="ui-icon" aria-hidden="true" focusable="false" /></RouterLink
      ><RouterLink
        class="text-link"
        :to="{ name: 'home', params: localeParams(locale), hash: '#about-kristina' }"
        >{{ t('hero.about') }} <UserRound class="ui-icon" aria-hidden="true" focusable="false"
      /></RouterLink>
    </div>
    <HeroSlideshow />
  </section>
</template>

<style scoped>
.hero-copy {
  container-type: inline-size;
}
.eyebrow {
  text-transform: uppercase;
}
.hero-heading {
  font-family: var(--font-heading);
  font-weight: 400;
  /* The longest line needs about 6.2em, so 15.5cqw keeps each phrase on one line. */
  font-size: clamp(2.5rem, 15.5cqw, 5.25rem);
  line-height: 1.14;
  letter-spacing: 0;
  overflow-wrap: normal;
  word-break: normal;
}

@media (max-width: 700px) {
  /* One column in the order heading, photo, button, text, so Kristina is on the first screen. */
  .hero {
    gap: 20px;
    padding-top: 20px;
  }
  .hero-copy {
    display: contents;
  }
  .hero-copy > .eyebrow {
    order: 0;
    margin-bottom: -8px;
  }
  .hero-heading {
    order: 1;
    margin-top: 0;
    font-size: clamp(2.5rem, 13.6vw, 4rem);
  }
  .hero-slideshow {
    order: 2;
  }
  .hero-description {
    order: 4;
    margin: 6px 0 0;
  }
  .text-link {
    order: 5;
    margin-top: 0;
  }
  .hero-program-cta {
    order: 3;
    display: flex;
    width: 100%;
    min-height: 60px;
    padding: 18px 22px;
    font-size: 1.125rem;
    line-height: 1.4;
    background: var(--ink);
    color: var(--on-dark);
    box-shadow: 0 6px 0 var(--accent);
  }
  .hero-program-cta:hover {
    background: var(--accent-text);
  }
  .hero-program-cta > span {
    font-size: 1.5rem;
    flex-shrink: 0;
  }
}
</style>
