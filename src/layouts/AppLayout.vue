<script setup lang="ts">
import { computed } from 'vue';
import { RouterLink, RouterView, useRoute, useRouter } from 'vue-router';
import { Home, ReceiptText, ShoppingBag, UserRound } from 'lucide-vue-next';
import { useAuthStore } from '@/stores/auth';

const route = useRoute();
const router = useRouter();
const auth = useAuthStore();
const title = computed(() => String(route.meta.title || 'JM 商贸'));

function logout() {
  auth.logout();
  router.replace('/login');
}
</script>

<template>
  <div class="phone-shell">
    <header class="app-header">
      <div>
        <p class="eyebrow">JM 商贸</p>
        <h1>{{ title }}</h1>
      </div>
      <button class="text-button" type="button" @click="logout">退出</button>
    </header>

    <main class="app-main">
      <RouterView />
    </main>

    <nav class="bottom-nav" aria-label="主导航">
      <RouterLink to="/" class="nav-item">
        <Home :size="21" />
        <span>首页</span>
      </RouterLink>
      <RouterLink to="/products" class="nav-item">
        <ShoppingBag :size="21" />
        <span>采购</span>
      </RouterLink>
      <RouterLink to="/orders" class="nav-item">
        <ReceiptText :size="21" />
        <span>订单</span>
      </RouterLink>
      <RouterLink to="/profile" class="nav-item">
        <UserRound :size="21" />
        <span>我的</span>
      </RouterLink>
    </nav>
  </div>
</template>
