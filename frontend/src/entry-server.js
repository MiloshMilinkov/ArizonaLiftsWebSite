// Build-time entry: build/prerender.js renders each page to HTML with it.
import { createSSRApp } from 'vue'
import { renderToString } from 'vue/server-renderer'
import { createMemoryHistory } from 'vue-router'
import App from './App.vue'
import { createAppI18n } from './i18n'
import { createAppRouter } from './router'
import { routeLocale } from './i18n/locale'

export async function render(url) {
  const router = createAppRouter(createMemoryHistory())
  await router.push(url)
  await router.isReady()
  const i18n = createAppI18n(routeLocale(router.currentRoute.value.params))
  const app = createSSRApp(App).use(i18n).use(router)
  const context = {}
  const html = await renderToString(app, context)
  return { html, teleports: context.teleports || {}, route: router.currentRoute.value.name }
}
