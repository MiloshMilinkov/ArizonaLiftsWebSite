<script setup>
import { useI18n } from 'vue-i18n'
import { localeParams } from '@/i18n/locale'
const { t, locale } = useI18n()
</script>

<template>
  <section class="program-heading">
    <span class="eyebrow">404</span>
    <h1>{{ t('common.notFound') }}</h1>
    <RouterLink class="button primary" :to="{ name: 'home', params: localeParams(locale) }">
      {{ t('nav.home') }}
    </RouterLink>
  </section>
</template>
