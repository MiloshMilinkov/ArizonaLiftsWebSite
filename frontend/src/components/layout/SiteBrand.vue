<script setup>
import { Dumbbell } from '@lucide/vue'
import { useI18n } from 'vue-i18n'
import { localeParams } from '@/i18n/locale'
const { t, locale } = useI18n()
</script>
<template>
  <RouterLink
    class="brand"
    :to="{ name: 'home', params: localeParams(locale) }"
    :aria-label="t('nav.brand')"
    >arizona<span>lifts</span
    ><i><Dumbbell class="ui-icon" aria-hidden="true" focusable="false" /></i
  ></RouterLink>
</template>
