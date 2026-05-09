<script setup lang="ts">
import { onMounted, ref } from 'vue';
import { RouterLink } from 'vue-router';
import { api } from '@/api/platform';
import EmptyState from '@/components/EmptyState.vue';
import type { Order } from '@/types';

const orders = ref<Order[]>([]);

function statusLabel(status: string) {
  return ({ processing: '处理中', completed: '已完成', cancelled: '已取消' } as Record<string, string>)[status] || status;
}

onMounted(async () => {
  const data = await api.orders();
  orders.value = data.items;
});
</script>

<template>
  <section class="list">
    <RouterLink v-for="order in orders" :key="order.id" :to="`/orders/${order.id}`" class="record-card">
      <div class="row-between">
        <h3>{{ order.productTitle }}</h3>
        <span class="badge">{{ statusLabel(order.status) }}</span>
      </div>
      <p class="muted">订单号：{{ order.orderNo }}</p>
      <div class="row-between">
        <span>数量 {{ order.quantity }}</span>
        <strong class="price">¥{{ order.totalAmount.toFixed(2) }}</strong>
      </div>
    </RouterLink>
    <EmptyState v-if="orders.length === 0" text="暂无采购订单" />
  </section>
</template>
