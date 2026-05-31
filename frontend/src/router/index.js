import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  {
    path: '/login',
    name: 'Login',
    component: () => import('../views/user/Login.vue'),
    meta: { title: '登录' },
  },
  {
    path: '/',
    component: () => import('../layout/MainLayout.vue'),
    redirect: '/dashboard',
    children: [
      {
        path: 'dashboard',
        name: 'Dashboard',
        component: () => import('../views/Dashboard.vue'),
        meta: { title: '仪表盘' },
      },
      {
        path: 'product',
        name: 'ProductList',
        component: () => import('../views/product/ProductList.vue'),
        meta: { title: '商品管理' },
      },
      {
        path: 'product/:id',
        name: 'ProductDetail',
        component: () => import('../views/product/ProductDetail.vue'),
        meta: { title: '商品详情' },
      },
      {
        path: 'order',
        name: 'OrderList',
        component: () => import('../views/order/OrderList.vue'),
        meta: { title: '订单管理' },
      },
      {
        path: 'ai/copy',
        name: 'AICopy',
        component: () => import('../views/ai/AICopyGen.vue'),
        meta: { title: 'AI 文案生成' },
      },
      {
        path: 'ai/service',
        name: 'AIService',
        component: () => import('../views/ai/AICustomerService.vue'),
        meta: { title: 'AI 客服' },
      },
      {
        path: 'ai/search',
        name: 'AISearch',
        component: () => import('../views/ai/AISearch.vue'),
        meta: { title: 'AI 智能搜索' },
      },
    ],
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router
