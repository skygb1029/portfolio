import { createApp } from 'vue'
import { createPinia } from 'pinia'
import { createRouter, createWebHashHistory } from 'vue-router'
import Lesson from './Lesson.vue'

const emptyView = { render: () => null }
const router = createRouter({
  history: createWebHashHistory(),
  routes: [
    { path: '/', component: emptyView },
    { path: '/summary', component: emptyView },
    { path: '/:pathMatch(.*)*', redirect: '/' },
  ],
})
createApp(Lesson).use(createPinia()).use(router).mount('#demo-root')
