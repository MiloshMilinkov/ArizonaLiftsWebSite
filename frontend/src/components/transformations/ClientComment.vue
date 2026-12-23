<script setup>
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
const props = defineProps({ comment: { type: Object, required: true }, standalone: Boolean })
const { t, locale } = useI18n()
const copy = computed(() => props.comment[locale.value] || props.comment.en)
</script>
<template>
  <article class="client-comment">
    <component :is="standalone ? 'h3' : 'h4'">{{ copy.title }}</component>
    <blockquote>{{ copy.quote }}</blockquote>
    <details>
      <summary>{{ t('transformations.showOriginal') }}</summary>
      <p>{{ copy.text }}</p>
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
  </article>
</template>
<style scoped>
.client-comment {
  break-inside: avoid;
  margin-bottom: 24px;
  padding: clamp(22px, 3vw, 32px);
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 18px;
}
h3,
h4 {
  font-size: 1.6rem;
  margin: 0 0 16px;
}
blockquote {
  margin: 0;
  font-size: 1.15rem;
}
details {
  margin-top: 14px;
}
summary {
  padding: 10px 0;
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
p {
  padding: 6px 0 20px;
  color: var(--muted);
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
