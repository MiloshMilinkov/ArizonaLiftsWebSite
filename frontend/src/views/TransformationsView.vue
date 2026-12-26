<script setup>
import { useI18n } from 'vue-i18n'
import ContactStrip from '@/components/common/ContactStrip.vue'
import TransformationCard from '@/components/transformations/TransformationCard.vue'
import ClientComment from '@/components/transformations/ClientComment.vue'
import { clientCards } from '@/content/clientCards'
import comments from '@/content/testimonials.json'
import photos from '@/content/transformations.json'
const { t } = useI18n()
const cards = clientCards(photos, comments)
</script>

<template>
  <section class="transformations" aria-labelledby="transformations-title">
    <div class="transformations__heading">
      <span class="eyebrow">{{ t('transformations.eyebrow') }}</span>
      <h1 id="transformations-title">{{ t('transformations.title') }}</h1>
      <p>{{ t('transformations.description') }}</p>
      <p class="transformations__note">{{ t('transformations.note') }} {{ t('results.note') }}</p>
    </div>
    <div class="transformations__cards">
      <template v-for="({ photo, comment }, index) in cards" :key="(photo || comment).id">
        <ClientComment v-if="comment" :comment="comment" :photo="photo" />
        <TransformationCard v-else :story="photo" :eager="index === 0" />
      </template>
    </div>
  </section>
  <ContactStrip :title="t('contact.resultsTitle')" :text="t('contact.resultsText')" />
</template>

<style scoped>
.transformations {
  max-width: 1600px;
  margin: auto;
  padding: clamp(48px, 7vw, 96px) 6%;
}
.transformations__heading {
  max-width: 800px;
  margin: 0 auto 48px;
  text-align: center;
}
.transformations__heading .eyebrow {
  justify-content: center;
}
.transformations__heading p {
  margin-top: 16px;
  color: var(--muted);
  line-height: 1.8;
}
.transformations__heading .transformations__note {
  margin-top: 8px;
  font-size: 0.9rem;
}
.transformations__cards {
  max-width: 1120px;
  margin: auto;
}
/* The fixed breaks keep every card in its column when a message opens. Move them when cards are
   added, so the columns stay about as long as each other. */
@media (min-width: 1001px) {
  .transformations__cards {
    columns: 3;
    column-gap: 24px;
  }
  .transformations__cards > :nth-child(7),
  .transformations__cards > :nth-child(12) {
    break-before: column;
  }
}
@media (min-width: 601px) and (max-width: 1000px) {
  .transformations__cards {
    columns: 2;
    column-gap: 24px;
  }
  .transformations__cards > :nth-child(10) {
    break-before: column;
  }
}
</style>
