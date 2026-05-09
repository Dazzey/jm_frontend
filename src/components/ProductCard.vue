<script setup lang="ts">
import type { Product } from '@/types';

defineProps<{ product: Product }>();
</script>

<template>
  <article class="product-card">
    <div class="product-cover">
      <span>{{ product.title.slice(0, 2) }}</span>
    </div>
    <div class="product-body">
      <h3>{{ product.title }}</h3>
      <p>{{ product.description }}</p>
      <div class="product-meta">
        <strong>¥{{ product.price.toFixed(2) }}</strong>
        <span>库存 {{ product.stock }}</span>
      </div>
    </div>
  </article>
</template>
