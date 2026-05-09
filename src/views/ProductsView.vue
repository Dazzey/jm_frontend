<script setup lang="ts">
import { onMounted, ref } from 'vue';
import { RouterLink } from 'vue-router';
import { api } from '@/api/platform';
import EmptyState from '@/components/EmptyState.vue';
import ProductCard from '@/components/ProductCard.vue';
import type { Product } from '@/types';

const products = ref<Product[]>([]);
const loading = ref(true);

onMounted(async () => {
  const data = await api.products();
  products.value = data.items;
  loading.value = false;
});
</script>

<template>
  <section class="section hero-band">
    <h2>采购专区</h2>
    <p>选择商品后可直接创建采购订单，演示版支付状态会自动置为已支付。</p>
  </section>

  <section class="list">
    <RouterLink v-for="product in products" :key="product.id" :to="`/products/${product.id}`">
      <ProductCard :product="product" />
    </RouterLink>
    <EmptyState v-if="!loading && products.length === 0" text="暂无可采购商品" />
  </section>
</template>
