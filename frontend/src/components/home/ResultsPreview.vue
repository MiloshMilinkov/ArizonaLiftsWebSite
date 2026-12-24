<script setup>
import { ArrowRight } from '@lucide/vue'
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { localeParams } from '@/i18n/locale'
import comments from '@/content/testimonials.json'
import stories from '@/content/transformations.json'

// The gallery is ordered strongest first, so its first two photos lead here too.
// The quote is not tied to either photo, so it is never presented as a caption.
const photos = stories.slice(0, 2)
const milestone = comments.find((comment) => comment.id === 'progress-milestone')
const { t, locale } = useI18n()
const quote = computed(() => milestone[locale.value] || milestone.en)
</script>

<template>
  <!-- The id keeps older links to /#transformations working. -->
  <section id="transformations" class="results" aria-labelledby="results-title">
    <h2 id="results-title">{{ t('results.title') }}</h2>
    <div class="results__grid">
      <ul class="results__photos">
        <li v-for="photo in photos" :key="photo.id">
          <img
            :src="photo.image"
            :width="photo.width"
            :height="photo.height"
            :alt="(photo[locale] || photo.en).alt"
            loading="lazy"
            decoding="async"
          />
        </li>
      </ul>
      <figure class="results__quote">
        <blockquote>{{ quote.quote }}</blockquote>
        <figcaption>{{ t('results.quoteSource') }}</figcaption>
      </figure>
    </div>
    <div class="results__footer">
      <RouterLink
        class="button results__all"
        :to="{ name: 'transformations', params: localeParams(locale) }"
        >{{ t('results.all') }} <ArrowRight class="ui-icon" aria-hidden="true" focusable="false"
      /></RouterLink>
      <p>{{ t('results.note') }}</p>
    </div>
  </section>
</template>

<style scoped>
.results {
  max-width: 1600px;
  margin: 0 auto;
  padding: clamp(28px, 4vw, 56px) 6% 0;
  scroll-margin-top: 120px;
}
h2 {
  font-size: clamp(2rem, 4vw, 3.4rem);
  margin-bottom: 28px;
}
.results__grid {
  display: grid;
  grid-template-columns: minmax(0, 2fr) minmax(0, 1fr);
  gap: 20px;
}
.results__photos {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 20px;
  list-style: none;
  margin: 0;
  padding: 0;
}
.results__photos li {
  overflow: hidden;
  border-radius: 10px;
  background: var(--sand);
}
.results__photos img {
  display: block;
  width: 100%;
  height: 100%;
  aspect-ratio: 1;
  object-fit: cover;
}
.results__quote {
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  gap: 16px;
  margin: 0;
  padding: clamp(24px, 2.4vw, 36px);
  border-radius: 10px;
  background: var(--ink);
  color: var(--on-dark);
}
.results__quote blockquote {
  margin: 0;
  padding: 0;
  border: 0;
  font-size: clamp(1.35rem, 2.4vw, 2.2rem);
  line-height: 1.35;
}
.results__quote figcaption {
  color: var(--muted-on-dark);
  font-size: 0.9rem;
}
.results__footer {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 16px 24px;
  margin-top: 24px;
}
.results__footer p {
  color: var(--muted);
  font-size: 0.9rem;
  line-height: 1.6;
}
.results__all {
  border-color: var(--control-border);
}
.results__all:hover {
  background: var(--rose);
}
@media (max-width: 1000px) {
  .results__grid {
    grid-template-columns: 1fr;
  }
}
@media (max-width: 700px) {
  .results__photos {
    display: flex;
    gap: 12px;
    overflow-x: auto;
    scroll-snap-type: x mandatory;
  }
  .results__photos li {
    flex: 0 0 86%;
    scroll-snap-align: start;
  }
  .results__all {
    width: 100%;
  }
}
</style>
