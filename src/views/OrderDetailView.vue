<script setup lang="ts">
import { onMounted, ref } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { api } from '@/api/platform';
import type { Order } from '@/types';

const route = useRoute();
const router = useRouter();
const order = ref<Order | null>(null);
const message = ref('');

async function load() {
  order.value = await api.order(Number(route.params.id));
}

async function cancel() {
  if (!order.value) return;
  try {
    order.value = await api.cancelOrder(order.value.id);
    message.value = '订单已取消';
  } catch (error) {
    message.value = error instanceof Error ? error.message : '取消失败';
  }
}

onMounted(load);
</script>

<template>
  <section v-if="order" class="panel">
    <div class="row-between">
      <h2>{{ order.productTitle }}</h2>
      <span class="badge">{{ order.status }}</span>
    </div>
    <p class="muted">订单号：{{ order.orderNo }}</p>
    <div class="stat-grid section">
      <div class="stat-tile">
        <span>数量</span>
        <strong>{{ order.quantity }}</strong>
      </div>
      <div class="stat-tile">
        <span>金额</span>
        <strong>¥{{ order.totalAmount.toFixed(2) }}</strong>
      </div>
    </div>
    <button v-if="order.status !== 'cancelled'" class="secondary-button" type="button" @click="cancel">取消订单</button>
    <button class="text-button" type="button" @click="router.back()">返回</button>
    <p v-if="message" class="message">{{ message }}</p>
  </section>
</template>
