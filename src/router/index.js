import { defineRouter } from '#q-app/wrappers'
import { createRouter, createWebHashHistory } from 'vue-router'
import routes from './routes'
export default defineRouter(() => createRouter({ history: createWebHashHistory(), routes, scrollBehavior: (to, from, saved) => saved || (to.path.split('/')[1] === from.path.split('/')[1] && from.params.id && to.params.id && to.name === 'suspects' ? false : { top: 0 }) }))
