import { createRouter, createWebHistory } from 'vue-router'
import Home from '../pages/homePage.vue'
import Projects from '../pages/Projects.vue'
import About from '../pages/AboutUs.vue'
import Skills from '../pages/Skills.vue'
import Experience from '../pages/Experience.vue'
import Contact from '../pages/Contact.vue'
const routes = [
 { path: '/', name: 'home', component: Home },
 { path: '/about', name: 'about', component: About },
 { path: '/skills', name: 'skills', component: Skills },
 { path: '/projects', name: 'projects', component: Projects },
 { path: '/experience', name: 'experience', component: Experience },
 { path: '/contact', name: 'contact', component: Contact },
]
const router = createRouter({ history: createWebHistory(import.meta.env.BASE_URL), routes })
export default router
