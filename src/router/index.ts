import { createRouter, createWebHistory } from '@ionic/vue-router'

const routes = [
  { path: '/', redirect: '/login' },

  { path: '/login', component: () => import('../views/LoginPage.vue') },
  { path: '/home', component: () => import('../views/HomePage.vue') },
  { path: '/cadastro', component: () => import('../views/CadastroPage.vue') },
  { path: '/recuperar', component: () => import('../views/RecuperarSenhaPage.vue') },

  { path: '/livro/:id', component: () => import('../views/LivroDetalhePage.vue') }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router