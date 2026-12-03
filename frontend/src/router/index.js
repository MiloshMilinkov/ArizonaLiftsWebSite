import { applyMetadata, pageMetadata } from '@/seo/metadata'
import { createRouter, createWebHistory } from 'vue-router'
import i18n from '@/i18n'
import { siteOrigin } from '@/config/seo'
import JourneyView from '@/views/JourneyView.vue'
import { languageTags, routeLocale } from '@/i18n/locale'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      // Serbian moved from /sr to the bare URLs; keep old links working.
      path: '/sr/:section(programs|transformations)?',
      redirect: (to) => ({
        path: '/' + (to.params.section || ''),
        query: to.query,
        hash: to.hash,
      }),
    },
    {
      path: '/:locale(en)?',
      name: 'home',
      component: JourneyView,
      meta: { titleKey: 'meta.home' },
    },
    {
      path: '/:locale(en)?/programs',
      name: 'programs',
      component: JourneyView,
      meta: { titleKey: 'meta.programs' },
    },
    {
      path: '/:locale(en)?/transformations',
      name: 'transformations',
      component: JourneyView,
      meta: { titleKey: 'meta.transformations' },
    },
    { path: '/:pathMatch(.*)*', redirect: '/' },
  ],
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) return savedPosition
    if (from.name && routeLocale(to.params) !== routeLocale(from.params)) return false
    // Wait until the initial app mount has rendered the shared sections.
    return new Promise((resolve) =>
      requestAnimationFrame(() =>
        requestAnimationFrame(() => {
          const target = document.getElementById(to.hash.slice(1) || to.name)
          if (!target) return resolve({ top: 0 })
          const headerHeight =
            document.querySelector('.header')?.getBoundingClientRect().height || 100
          resolve({
            el: target,
            top: headerHeight + 20,
            behavior:
              from.name && !window.matchMedia('(prefers-reduced-motion: reduce)').matches
                ? 'smooth'
                : 'auto',
          })
        }),
      ),
    )
  },
})

router.afterEach((to, from, failure) => {
  if (failure) return
  const locale = routeLocale(to.params)
  i18n.global.locale.value = locale
  document.documentElement.lang = languageTags[locale]
  applyMetadata(
    pageMetadata(siteOrigin, locale, {
      home: i18n.global.t('meta.home'),
      description: i18n.global.t('meta.description'),
    }),
  )
})
export default router
