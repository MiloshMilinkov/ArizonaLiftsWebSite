import { createRouter } from 'vue-router'
import HomeView from '@/views/HomeView.vue'
import NotFoundView from '@/views/NotFoundView.vue'
import ProgramsView from '@/views/ProgramsView.vue'
import TransformationsView from '@/views/TransformationsView.vue'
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
  { path: '/:locale(en)?', name: 'home', component: HomeView },
  { path: '/:locale(en)?/programs', name: 'programs', component: ProgramsView },
  {
    path: '/:locale(en)?/transformations',
    name: 'transformations',
    component: TransformationsView,
  },
  { path: '/:locale(en)?/:pathMatch(.*)*', name: 'notFound', component: NotFoundView },
]

function scrollBehavior(to, from, savedPosition) {
  if (savedPosition) return savedPosition
  if (from.name && routeLocale(to.params) !== routeLocale(from.params)) return false
  const id = to.hash.slice(1)
  if (!id) return { top: 0 }
  // Wait until the page has rendered the section.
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
          // Glide only within a page; a new page opens in place.
          behavior:
            from.name === to.name && !window.matchMedia('(prefers-reduced-motion: reduce)').matches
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
