import { createRouter } from 'vue-router'
import JourneyView from '@/views/JourneyView.vue'
import SectionPage from '@/views/SectionPage.vue'
import NotFoundView from '@/views/NotFoundView.vue'
import { routeLocale } from '@/i18n/locale'

const routes = [
  {
    // Serbian moved from /sr to the bare URLs; keep old links working.
    path: '/sr/:section(programs|transformations)?',
    redirect: (to) => ({
      path: '/' + (to.params.section || ''),
      query: to.query,
      hash: to.hash,
    }),
  },
  // Home scrolls through every section; the nav links to them as /#programs.
  { path: '/:locale(en)?', name: 'home', component: JourneyView },
  // Programs and transformations also get a page of their own, so search engines can rank them.
  {
    path: '/:locale(en)?/programs',
    name: 'programs',
    component: SectionPage,
    props: { section: 'programs' },
  },
  {
    path: '/:locale(en)?/transformations',
    name: 'transformations',
    component: SectionPage,
    props: { section: 'transformations' },
  },
  { path: '/:locale(en)?/:pathMatch(.*)*', name: 'notFound', component: NotFoundView },
]

function scrollBehavior(to, from, savedPosition) {
  if (savedPosition) return savedPosition
  if (from.name && routeLocale(to.params) !== routeLocale(from.params)) return false
  const id = to.hash.slice(1) || (to.name === 'home' && from.name ? 'home' : '')
  if (!id) return { top: 0 }
  // Wait until the initial app mount has rendered the shared sections.
  return new Promise((resolve) =>
    requestAnimationFrame(() =>
      requestAnimationFrame(() => {
        const target = document.getElementById(id)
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
}

// A factory, so the browser uses web history and the prerender uses memory history.
export function createAppRouter(history) {
  return createRouter({ history, routes, scrollBehavior })
}
