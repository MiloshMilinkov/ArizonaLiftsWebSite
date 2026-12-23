<script setup>
import { Dumbbell } from '@lucide/vue'
import { useI18n } from 'vue-i18n'
import { localeParams } from '@/i18n/locale'
const { t, locale } = useI18n()
import HomeHero from '@/components/home/HomeHero.vue'
import CoachingGuide from '@/components/home/CoachingGuide.vue'
import ResultsPreview from '@/components/home/ResultsPreview.vue'
import TrainerFacts from '@/components/home/TrainerFacts.vue'
import SocialFeed from '@/components/home/SocialFeed.vue'
import { useSiteContent } from '@/composables/useSiteContent'
const { profile } = useSiteContent()
</script>
<template>
  <HomeHero />
  <TrainerFacts />
  <ResultsPreview />
  <section class="intro">
    <div>
      <h2>
        {{ t('home.more') }}<br />{{ t('home.commitment') }} <em>{{ t('home.you') }}</em>
      </h2>
    </div>
    <div class="intro-copy">
      <p>{{ profile.description }}</p>
      <blockquote>{{ profile.quote }}</blockquote>
      <span class="small">{{ profile.quoteAttribution }}</span>
      <RouterLink class="text-link" :to="{ name: 'programs', params: localeParams(locale) }"
        >{{ t('home.explore') }} <Dumbbell class="ui-icon" aria-hidden="true" focusable="false"
      /></RouterLink>
    </div>
  </section>
  <CoachingGuide />
  <SocialFeed />
</template>
