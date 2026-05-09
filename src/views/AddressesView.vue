<script setup lang="ts">
import { onMounted, reactive, ref } from 'vue';
import { api } from '@/api/platform';
import EmptyState from '@/components/EmptyState.vue';
import type { Address } from '@/types';

const addresses = ref<Address[]>([]);
const message = ref('');
const form = reactive({
  name: '',
  phone: '',
  province: '广东省',
  city: '深圳市',
  district: '南山区',
  detail: '',
});

async function load() {
  addresses.value = await api.addresses();
}

async function create() {
  try {
    await api.createAddress(form);
    Object.assign(form, { name: '', phone: '', province: '广东省', city: '深圳市', district: '南山区', detail: '' });
    message.value = '地址已新增';
    await load();
  } catch (error) {
    message.value = error instanceof Error ? error.message : '新增失败';
  }
}

async function setDefault(id: number) {
  await api.setDefaultAddress(id);
  await load();
}

async function remove(id: number) {
  await api.deleteAddress(id);
  await load();
}

onMounted(load);
</script>

<template>
  <section class="panel section">
    <h2>新增地址</h2>
    <div class="form-grid">
      <label class="field"><span>收货人</span><input v-model.trim="form.name" /></label>
      <label class="field"><span>手机号</span><input v-model.trim="form.phone" inputmode="tel" /></label>
      <label class="field"><span>省份</span><input v-model.trim="form.province" /></label>
      <label class="field"><span>城市</span><input v-model.trim="form.city" /></label>
      <label class="field"><span>区县</span><input v-model.trim="form.district" /></label>
      <label class="field"><span>详细地址</span><input v-model.trim="form.detail" /></label>
      <button class="primary-button" type="button" @click="create">保存地址</button>
    </div>
    <p v-if="message" class="message">{{ message }}</p>
  </section>

  <section class="list">
    <article v-for="item in addresses" :key="item.id" class="record-card">
      <div class="row-between">
        <h3>{{ item.name }} {{ item.maskedPhone }}</h3>
        <span v-if="item.isDefault" class="badge">默认</span>
      </div>
      <p class="muted">{{ item.province }}{{ item.city }}{{ item.district }} {{ item.detail }}</p>
      <div class="row-between">
        <button class="text-button" type="button" @click="setDefault(item.id)">设为默认</button>
        <button class="text-button" type="button" @click="remove(item.id)">删除</button>
      </div>
    </article>
    <EmptyState v-if="addresses.length === 0" text="暂无收货地址" />
  </section>
</template>
