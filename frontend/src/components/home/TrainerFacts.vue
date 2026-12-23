<script setup>
import { useI18n } from 'vue-i18n'

// The same facts as in the "about" copy (content/coaching.*.json); change them together.
const { t } = useI18n()
const facts = ['people', 'years', 'licence']
</script>

<template>
  <section class="trainer-facts" :aria-label="t('facts.label')">
    <ul>
      <li v-for="fact in facts" :key="fact">
        <strong>{{ t('facts.' + fact + '.value') }}</strong>
        <span>{{ t('facts.' + fact + '.text') }}</span>
      </li>
    </ul>
  </section>
</template>

<style scoped>
.trainer-facts {
  max-width: 1600px;
  margin: 0 auto;
  padding: 12px 6% 28px;
}
ul {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  list-style: none;
  margin: 0;
  padding: 26px 8px;
  border-radius: 18px;
  background: linear-gradient(110deg, var(--sand), var(--rose));
}
li {
  display: flex;
  align-items: center;
  gap: 18px;
  min-width: 0;
  padding: 4px 28px;
}
li + li {
  border-left: 1px solid var(--control-border);
}
strong {
  flex-shrink: 0;
  font-family: var(--font-heading);
  font-weight: 400;
  font-size: clamp(2rem, 3vw, 2.8rem);
  line-height: 1.15;
  color: var(--accent-text);
}
span {
  font-size: 0.95rem;
  line-height: 1.5;
}
@media (max-width: 1000px) {
  ul {
    grid-template-columns: 1fr;
    padding: 6px 20px;
  }
  li {
    padding: 14px 0;
  }
  li + li {
    border-left: 0;
    border-top: 1px solid var(--border);
  }
  strong {
    width: 5.8rem;
    font-size: 1.75rem;
  }
}
</style>
