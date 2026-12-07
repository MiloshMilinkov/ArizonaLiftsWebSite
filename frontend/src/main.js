/*
 * ARIZONALIFTS website
 * Copyright (c) 2026 Miloš Milinkov. All rights reserved.
 * Proprietary and confidential. Use, copying, modification or distribution
 * without written permission is prohibited. See the LICENSE file.
 */
import { createApp, createSSRApp } from 'vue'
import { createWebHistory } from 'vue-router'
import App from './App.vue'
import { createAppI18n } from './i18n'
import { createAppRouter } from './router'
import { languageTags, routeLocale } from './i18n/locale'
import { siteOrigin } from './config/seo'
import { applyMetadata, pageMetadata } from './seo/metadata'
import en from './locales/en.json'
import sr from './locales/sr.json'
import './assets/styles/main.css'

const messages = { en, sr }

const i18n = createAppI18n()
const router = createAppRouter(createWebHistory(import.meta.env.BASE_URL))

router.afterEach((to, from, failure) => {
  if (failure) return
  const locale = routeLocale(to.params)
  i18n.global.locale.value = locale
  document.documentElement.lang = languageTags[locale]
  applyMetadata(pageMetadata(siteOrigin, locale, to.name, messages[locale].meta))
})

// Built pages arrive prerendered (build/prerender.js), so hydrate them; the dev server sends an empty #app.
const container = document.getElementById('app')
const app = (container.hasChildNodes() ? createSSRApp : createApp)(App).use(i18n).use(router)
router.isReady().then(() => app.mount(container))
