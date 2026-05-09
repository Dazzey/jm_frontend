<script setup lang="ts">
import { onMounted, ref } from 'vue';
import { RouterLink } from 'vue-router';
import { ArrowRight } from 'lucide-vue-next';
import { api, type HomePayload } from '@/api/platform';
import ProductCard from '@/components/ProductCard.vue';

const home = ref<HomePayload | null>(null);
const loading = ref(true);

onMounted(async () => {
  home.value = await api.home();
  loading.value = false;
});
</script>

<template>
  <section class="section hero-band">
    <h2>JM 商贸采购台</h2>
    <p>{{ home?.notice || '正在加载平台信息...' }}</p>
  </section>

  <section class="section quick-grid">
    <RouterLink v-for="item in home?.quickActions || []" :key="item.path" :to="item.path" class="quick-tile">
      <span>{{ item.label }}</span>
      <ArrowRight :size="18" />
    </RouterLink>
  </section>

  <section class="section panel">
    <div class="row-between">
      <h2>精选商品</h2>
      <RouterLink class="text-button" to="/products">全部</RouterLink>
    </div>
    <div class="list">
      <RouterLink v-for="product in home?.products || []" :key="product.id" :to="`/products/${product.id}`">
        <ProductCard :product="product" />
      </RouterLink>
    </div>
    <p v-if="loading" class="muted">商品加载中...</p>
  </section>
</template>
