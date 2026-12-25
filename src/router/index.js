import { createRouter, createWebHashHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import ExperienceView from '../views/ExperienceView.vue'
import InfoView from '../views/InfoView.vue'
import ProjectsView from '../views/ProjectsView.vue'

const BASE_TITLE = 'Lacioppa Ignacio | Portfolio'

const router = createRouter({
  // GitHub Pages no redirige rutas desconocidas a index.html; con hash
  // se puede recargar o compartir cualquier página sin errores 404.
  history: createWebHashHistory(),
  routes: [
    { path: '/', name: 'inicio', component: HomeView },
    { path: '/experiencia', name: 'experiencia', component: ExperienceView, meta: { title: 'Experiencia' } },
    { path: '/informacion', name: 'informacion', component: InfoView, meta: { title: 'Información' } },
    { path: '/proyectos', name: 'proyectos', component: ProjectsView, meta: { title: 'Proyectos' } },
    { path: '/:pathMatch(.*)*', redirect: '/' },
  ],
  scrollBehavior: (to, from, savedPosition) => savedPosition ?? { top: 0 },
})

router.afterEach((to) => {
  document.title = to.meta.title ? `${BASE_TITLE} | ${to.meta.title}` : BASE_TITLE
})

export default router
