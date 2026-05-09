import { createRouter, createWebHashHistory } from 'vue-router';
import { useAuthStore } from '@/stores/auth';

export const router = createRouter({
  history: createWebHashHistory(),
  routes: [
    { path: '/login', name: 'login', component: () => import('@/views/AuthView.vue'), meta: { public: true, title: '登录' } },
    { path: '/register', name: 'register', component: () => import('@/views/AuthView.vue'), meta: { public: true, title: '注册' } },
    { path: '/reset', name: 'reset', component: () => import('@/views/AuthView.vue'), meta: { public: true, title: '重置密码' } },
    { path: '/', component: () => import('@/layouts/AppLayout.vue'), children: [
      { path: '', name: 'home', component: () => import('@/views/HomeView.vue'), meta: { title: '首页' } },
      { path: 'products', name: 'products', component: () => import('@/views/ProductsView.vue'), meta: { title: '采购' } },
      { path: 'products/:id', name: 'product-detail', component: () => import('@/views/ProductDetailView.vue'), meta: { title: '商品详情' } },
      { path: 'orders', name: 'orders', component: () => import('@/views/OrdersView.vue'), meta: { title: '订单' } },
      { path: 'orders/:id', name: 'order-detail', component: () => import('@/views/OrderDetailView.vue'), meta: { title: '订单详情' } },
      { path: 'consigns', name: 'consigns', component: () => import('@/views/ConsignsView.vue'), meta: { title: '寄售' } },
      { path: 'profile', name: 'profile', component: () => import('@/views/ProfileView.vue'), meta: { title: '我的' } },
      { path: 'addresses', name: 'addresses', component: () => import('@/views/AddressesView.vue'), meta: { title: '收货地址' } },
      { path: 'payment-accounts', name: 'payment-accounts', component: () => import('@/views/PaymentAccountsView.vue'), meta: { title: '收款方式' } },
      { path: 'wallet', name: 'wallet', component: () => import('@/views/WalletView.vue'), meta: { title: '资产中心' } },
      { path: 'withdrawals', name: 'withdrawals', component: () => import('@/views/WithdrawalsView.vue'), meta: { title: '提现' } },
      { path: 'team', name: 'team', component: () => import('@/views/TeamView.vue'), meta: { title: '团队' } },
    ] },
  ],
});

router.beforeEach(to => {
  const auth = useAuthStore();
  if (!to.meta.public && !auth.isLoggedIn) {
    return { name: 'login' };
  }
  return true;
});
