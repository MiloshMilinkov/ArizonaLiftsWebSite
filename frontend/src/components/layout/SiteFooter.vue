<script setup>
import { Camera, Music } from '@lucide/vue'
import { useI18n } from 'vue-i18n'
const { t, locale } = useI18n()
import SiteBrand from './SiteBrand.vue'
import { socialLinks } from '@/config/site'
import { localeParams, pages } from '@/i18n/locale'
</script>

<template>
  <footer>
    <div class="footer-top">
      <SiteBrand />
      <p>{{ t('footer.tagline') }}</p>
      <nav class="footer-pages" :aria-label="t('footer.pages')">
        <RouterLink
          v-for="page in pages"
          :key="page"
          :to="{ name: page, params: localeParams(locale) }"
          >{{ t('nav.' + page) }}</RouterLink
        >
      </nav>
      <div class="footer-socials">
        <a :href="socialLinks.instagram" target="_blank" rel="noopener noreferrer"
          >Instagram <Camera class="ui-icon" aria-hidden="true" focusable="false"
        /></a>
        <a :href="socialLinks.tiktok" target="_blank" rel="noopener noreferrer"
          >TikTok <Music class="ui-icon" aria-hidden="true" focusable="false"
        /></a>
      </div>
    </div>
    <div class="footer-bottom">
      <span data-allow-mismatch="text"
        >© {{ new Date().getFullYear() }} Arizona Lifts. {{ t('footer.rights') }}</span
      ><span>{{ t('footer.motto') }}</span>
    </div>
  </footer>
</template>
