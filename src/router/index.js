import { defineRouter } from '#q-app/wrappers'
import { createRouter, createWebHashHistory, createWebHistory } from 'vue-router'
import routes from './routes'

const clean = process.env.VUE_ROUTER_MODE === 'history'
export default defineRouter(() => {
  // a link copied from a build with #/ addresses still opens the right page
  if (clean && location.hash.startsWith('#/')) history.replaceState(null, '', location.hash.slice(1))
  // after a new release an open tab may ask for a file that no longer exists: load the new version once
  addEventListener('vite:preloadError', (e) => { try { if (Date.now() - (sessionStorage.getItem('arch-files:reload') || 0) < 20000) return; sessionStorage.setItem('arch-files:reload', Date.now()) } catch { return } e.preventDefault(); location.reload() })
  return createRouter({
    history: clean ? createWebHistory(process.env.VUE_ROUTER_BASE) : createWebHashHistory(), routes,
    scrollBehavior: (to, from, saved) => saved || (to.path.split('/')[1] === from.path.split('/')[1] && from.params.id && to.params.id && to.name === 'suspects' ? false : { top: 0 })
  })
})
