<script setup lang="ts">
import { onMounted, ref } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { PackageCheck } from 'lucide-vue-next';
import { api } from '@/api/platform';
import type { Address, Product } from '@/types';

const route = useRoute();
const router = useRouter();
const product = ref<Product | null>(null);
const addresses = ref<Address[]>([]);
const quantity = ref(1);
const addressId = ref<number | null>(null);
const message = ref('');

onMounted(async () => {
  product.value = await api.product(Number(route.params.id));
  try {
    addresses.value = await api.addresses();
    addressId.value = addresses.value.find(item => item.isDefault)?.id || addresses.value[0]?.id || null;
  } catch {
    addresses.value = [];
  }
});

async function buy() {
  if (!product.value) return;
  message.value = '';
  try {
    const order = await api.createOrder({
      productId: product.value.id,
      quantity: quantity.value,
      addressId: addressId.value || undefined,
    });
    await router.push(`/orders/${order.id}`);
  } catch (error) {
    message.value = error instanceof Error ? error.message : '下单失败';
  }
}
</script>

<template>
  <section v-if="product" class="panel section">
    <div class="product-cover" style="width: 100%; height: 180px">
      <span>{{ product.title.slice(0, 2) }}</span>
    </div>
    <h2>{{ product.title }}</h2>
    <p class="muted">{{ product.description }}</p>
    <div class="stat-grid section">
      <div class="stat-tile">
        <span>采购价</span>
        <strong>¥{{ product.price.toFixed(2) }}</strong>
      </div>
      <div class="stat-tile">
        <span>库存</span>
        <strong>{{ product.stock }}</strong>
      </div>
    </div>

    <div class="form-grid">
      <label class="field">
        <span>采购数量</span>
        <input v-model.number="quantity" type="number" min="1" />
      </label>
      <label class="field">
        <span>收货地址</span>
        <select v-model="addressId">
          <option :value="null">暂不选择地址</option>
          <option v-for="item in addresses" :key="item.id" :value="item.id">
            {{ item.name }} {{ item.city }}{{ item.district }} {{ item.detail }}
          </option>
        </select>
      </label>
      <button class="primary-button" type="button" @click="buy">
        <PackageCheck :size="18" />
        确认采购
      </button>
    </div>
    <p v-if="message" class="message">{{ message }}</p>
  </section>
</template>
