<script setup>
import { ArrowRight } from '@lucide/vue'
import { useI18n } from 'vue-i18n'
import { useSiteContent } from '@/composables/useSiteContent'
import { localeParams } from '@/i18n/locale'

// A short list of the packages; the programs page has the full cards. The section keeps the
// id "programs", so older links to /#programs still land on it.
const { programs } = useSiteContent()
const { t, locale } = useI18n()
</script>

<template>
  <section id="programs" class="packages" aria-labelledby="packages-title">
    <h2 id="packages-title">{{ t('packages.title') }}</h2>
    <ul>
      <li v-for="program in programs" :key="program.id">
        <h3>
          <RouterLink
            :to="{ name: 'programs', params: localeParams(locale), hash: '#' + program.id }"
            >{{
              program.type === 'personal' ? t('programs.personalTitle') : program.name
            }}</RouterLink
          >
          <span v-if="program.featured" class="packages__badge">{{
            t('programs.recommended')
          }}</span>
        </h3>
        <p>{{ program.description }}</p>
        <ArrowRight class="packages__arrow" aria-hidden="true" focusable="false" />
      </li>
    </ul>
    <RouterLink
      class="button packages__all"
      :to="{ name: 'programs', params: localeParams(locale) }"
      >{{ t('packages.all') }} <ArrowRight class="ui-icon" aria-hidden="true" focusable="false"
    /></RouterLink>
  </section>
</template>

<style scoped>
.packages {
  max-width: 1600px;
  margin: 0 auto;
  padding: clamp(48px, 6vw, 88px) 6% 0;
  scroll-margin-top: 120px;
}
h2 {
  font-size: clamp(2rem, 4vw, 3.4rem);
  margin-bottom: 20px;
}
ul {
  list-style: none;
  margin: 0;
  padding: 0;
  border-top: 1px solid var(--control-border);
}
li {
  position: relative;
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1.3fr) auto;
  align-items: center;
  gap: 8px 32px;
  padding: 24px 16px;
  border-bottom: 1px solid var(--border);
  transition: background 0.18s;
}
li:hover {
  background: var(--rose);
}
h3 {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px 16px;
  margin: 0;
  font-size: clamp(1.6rem, 2.4vw, 2.2rem);
  line-height: 1.2;
}
/* The link covers its whole row. */
h3 a::after {
  content: '';
  position: absolute;
  inset: 0;
}
.packages__badge {
  padding: 6px 12px;
  border-radius: 999px;
  background: var(--accent-text);
  color: var(--on-dark);
  font-family: var(--font-body);
  font-size: 0.75rem;
  font-weight: 700;
}
p {
  color: var(--muted);
  line-height: 1.6;
}
.packages__arrow {
  width: 24px;
  height: 24px;
  color: var(--accent-text);
}
.packages__all {
  margin-top: 24px;
  border-color: var(--control-border);
}
.packages__all:hover {
  background: var(--rose);
}
@media (max-width: 700px) {
  li {
    grid-template-columns: minmax(0, 1fr) auto;
    padding: 18px 0;
  }
  p {
    grid-row: 2;
    grid-column: 1 / -1;
    font-size: 0.95rem;
  }
  .packages__all {
    width: 100%;
  }
}
</style>
