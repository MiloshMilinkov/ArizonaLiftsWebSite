<script setup>
import { useI18n } from 'vue-i18n'
const { t } = useI18n()
import ContactStrip from '@/components/common/ContactStrip.vue'
import HomeHero from '@/components/home/HomeHero.vue'
import CoachingGuide from '@/components/home/CoachingGuide.vue'
import ProgramsPreview from '@/components/home/ProgramsPreview.vue'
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
  <ProgramsPreview />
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
    </div>
  </section>
  <CoachingGuide />
  <SocialFeed />
  <ContactStrip
    :eyebrow="t('contact.fit')"
    :title="t('contact.start')"
    :text="t('contact.goals')"
  />
</template>
