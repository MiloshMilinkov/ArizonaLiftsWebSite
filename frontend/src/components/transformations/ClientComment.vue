<script setup>
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import TransformationCard from './TransformationCard.vue'
// Pass `photo` only when the message comes from the client in it.
const props = defineProps({
  comment: { type: Object, required: true },
  photo: { type: Object, default: undefined },
})
const { t, locale } = useI18n()
const copy = computed(() => props.comment[locale.value] || props.comment.en)
</script>
<template>
  <article class="client-comment">
    <TransformationCard v-if="photo" :story="photo" />
    <div class="client-comment__message">
      <h2>{{ copy.title }}</h2>
      <blockquote>{{ copy.quote }}</blockquote>
      <p class="client-comment__source">
        {{ photo ? t('transformations.sameClient') : t('results.quoteSource') }}
      </p>
      <details>
        <summary>{{ t('transformations.showOriginal') }}</summary>
        <p class="client-comment__text">{{ copy.text }}</p>
        <!-- Lazy, so the screenshot downloads only once the message is opened. -->
        <img
          :src="comment.image"
          :width="comment.width"
          :height="comment.height"
          :alt="t('transformations.commentImageAlt', { title: copy.title })"
          loading="lazy"
          decoding="async"
        />
      </details>
    </div>
  </article>
</template>
<style scoped>
.client-comment {
  break-inside: avoid;
  margin-bottom: 24px;
  overflow: hidden;
  background: var(--rose);
  border: 1px solid var(--border);
  border-radius: 16px;
}
/* The photo fills the top of the shared card. */
.client-comment > .transformation-photo {
  margin: 0;
  border: 0;
  border-radius: 0;
}
.client-comment__message {
  padding: clamp(22px, 2.2vw, 28px);
}
h2 {
  font-size: 1.6rem;
  margin: 0 0 16px;
}
blockquote {
  margin: 0;
  border-color: var(--accent-text);
  font-size: 1.15rem;
}
.client-comment__source {
  margin-top: 16px;
  color: var(--muted);
  font-size: 0.9rem;
  line-height: 1.6;
}
summary {
  padding: 11px 0;
  cursor: pointer;
  color: var(--accent-text);
  font-size: 0.9rem;
  font-weight: 600;
  line-height: 1.6;
}
summary:focus-visible {
  outline: 3px solid var(--focus);
  outline-offset: 5px;
}
.client-comment__text {
  padding: 6px 0 20px;
  line-height: 1.8;
  white-space: pre-line;
}
img {
  display: block;
  width: 100%;
  height: auto;
  border-radius: 10px;
}
</style>
