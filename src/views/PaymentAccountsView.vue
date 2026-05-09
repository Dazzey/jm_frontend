<script setup lang="ts">
import { onMounted, reactive, ref } from 'vue';
import { api } from '@/api/platform';
import EmptyState from '@/components/EmptyState.vue';
import type { PaymentAccount } from '@/types';

const accounts = ref<PaymentAccount[]>([]);
const message = ref('');
const form = reactive({
  type: 'bank',
  accountName: '',
  accountNo: '',
  bankName: '',
});

async function load() {
  accounts.value = await api.paymentAccounts();
}

async function create() {
  try {
    await api.createPaymentAccount(form);
    Object.assign(form, { type: 'bank', accountName: '', accountNo: '', bankName: '' });
    message.value = '收款方式已新增';
    await load();
  } catch (error) {
    message.value = error instanceof Error ? error.message : '新增失败';
  }
}

async function remove(id: number) {
  await api.deletePaymentAccount(id);
  await load();
}

onMounted(load);
</script>

<template>
  <section class="panel section">
    <h2>新增收款方式</h2>
    <div class="form-grid">
      <label class="field">
        <span>类型</span>
        <select v-model="form.type">
          <option value="bank">银行卡</option>
          <option value="alipay">支付宝</option>
          <option value="wechat">微信</option>
        </select>
      </label>
      <label class="field"><span>姓名</span><input v-model.trim="form.accountName" /></label>
      <label class="field"><span>账号</span><input v-model.trim="form.accountNo" /></label>
      <label class="field"><span>开户行</span><input v-model.trim="form.bankName" placeholder="支付宝/微信可留空" /></label>
      <button class="primary-button" type="button" @click="create">保存收款方式</button>
    </div>
    <p v-if="message" class="message">{{ message }}</p>
  </section>

  <section class="list">
    <article v-for="item in accounts" :key="item.id" class="record-card">
      <div class="row-between">
        <h3>{{ item.accountName }}</h3>
        <span class="badge">{{ item.type }}</span>
      </div>
      <p class="muted">{{ item.bankName || '电子钱包' }} · {{ item.accountNoMasked }}</p>
      <button class="text-button" type="button" @click="remove(item.id)">删除</button>
    </article>
    <EmptyState v-if="accounts.length === 0" text="暂无收款方式" />
  </section>
</template>
