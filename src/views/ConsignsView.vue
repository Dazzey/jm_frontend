<script setup lang="ts">
import { onMounted, ref } from 'vue';
import { api } from '@/api/platform';
import EmptyState from '@/components/EmptyState.vue';
import type { Consign, Product } from '@/types';

const products = ref<Product[]>([]);
const consigns = ref<Consign[]>([]);
const productId = ref<number | null>(null);
const quantity = ref(1);
const message = ref('');

async function load() {
  const [productPage, consignPage] = await Promise.all([api.products(), api.consigns()]);
  products.value = productPage.items;
  consigns.value = consignPage.items;
  productId.value = products.value[0]?.id || null;
}

async function submit() {
  if (!productId.value) return;
  try {
    await api.createConsign({ productId: productId.value, quantity: quantity.value });
    message.value = '寄售申请已提交';
    await load();
  } catch (error) {
    message.value = error instanceof Error ? error.message : '提交失败';
  }
}

onMounted(load);
</script>

<template>
  <section class="panel section">
    <h2>发起寄售</h2>
    <div class="form-grid">
      <label class="field">
        <span>商品</span>
        <select v-model="productId">
          <option v-for="product in products" :key="product.id" :value="product.id">{{ product.title }}</option>
        </select>
      </label>
      <label class="field">
        <span>数量</span>
        <input v-model.number="quantity" type="number" min="1" />
      </label>
      <button class="primary-button" type="button" @click="submit">提交寄售</button>
    </div>
    <p v-if="message" class="message">{{ message }}</p>
  </section>

  <section class="list">
    <article v-for="item in consigns" :key="item.id" class="record-card">
      <div class="row-between">
        <h3>{{ item.productTitle }}</h3>
        <span class="badge">{{ item.status }}</span>
      </div>
      <p class="muted">寄售单：{{ item.consignNo }}</p>
      <div class="row-between">
        <span>数量 {{ item.quantity }}</span>
        <strong class="price">¥{{ item.amount.toFixed(2) }}</strong>
      </div>
    </article>
    <EmptyState v-if="consigns.length === 0" text="暂无寄售记录" />
  </section>
</template>
