import { createRouter, createWebHistory } from 'vue-router';
import Homepage from '../features/infomation/HomePage.vue'; 
const routes = [
  {
    path: '/',
    name: 'Home',
    component: Homepage
  },
  {
    path: '/news',
    name: 'NewsList',
    component: () => import('../features/infomation/NewsListPage.vue')
  },
  {
    path: '/common',
    name: 'common',
    component: () => import('../common/components/commonview.vue')
  },
  {
    path: '/motto',
    name: 'Motto',
    component: () => import('../features/infomation/MottoPage/MottoPage.vue')
  },
  {
    path: '/history',
    name: 'History',
    component: () => import('../features/infomation/HistoryPage/HistoryPage.vue')
  },
  {
    path: '/ITA-HOME',
    name: 'ItaHome',
    component: () => import('../features/ita/itahomepage.vue')
  },
  {
    path: '/ita-list/:year',
    name: 'ItaList', 
    component: () => import('../features/ita/italistpage.vue')
  },
  {
    path: '/ita-detail/:year/:id', 
    name: 'ita-detail',
    component: () => import('../features/ita/itadetailpage.vue'), 
  },
  {
    path: '/procurement-HOME',
    name: 'ProcurementHome',
    component: () => import('../features/Procurement/Procurementhomepage.vue')
  },
  {
    path: '/procurement-detail/:id', 
    name: 'ProcurementDetail',
    component: () => import('../features/Procurement/Procurementdetailpage.vue'), 
  },
  {
    path: '/contact', 
    name: 'Contact',
    component: () => import('../features/infomation/ContactPage/ContactPage.vue'), 
  },
];

const router = createRouter({
  history: createWebHistory(process.env.BASE_URL),
  routes
});

export default router;
