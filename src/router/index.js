import { createRouter, createWebHashHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'

const router = createRouter({
  history: createWebHashHistory(),
  routes: [
    {
      path: '/',
      redirect: '/car/info', // 当访问根路径时，重定向到'/goods'
    },
    {
      path: '/car/make',
      name: 'carMake',
      component: () => import('../views/car/CarMakeView.vue'),
    },
    {
      path: '/car/info',
      name: 'carInfo',
      component: () => import('../views/car/CarInfoView.vue'),
    },
    {
      path: '/car/model',
      name: 'carModel',
      component: () => import('../views/car/CarModelView.vue'),
    },
    {
      path: '/car/color',
      name: 'carColor',
      component: () => import('../views/car/CarColorView.vue'),
    },
    {
      path: '/seller/info',
      name: 'sellerInfo',
      component: () => import('../views/SellerInfoView.vue'),
    },
    {
      path: '/buyer/info',
      name: 'buyerInfo',
      component: () => import('../views/BuyerInfoView.vue'),
    },
    {
      path: '/contract',
      name: 'contract',
      component: () => import('../views/ContractView.vue'),
    },
  ],
})

export default router
