<script setup lang="ts">
import { onMounted, ref } from 'vue';
import { api } from '@/api/platform';
import EmptyState from '@/components/EmptyState.vue';
import type { PaymentAccount, Withdrawal } from '@/types';

const accounts = ref<PaymentAccount[]>([]);
const withdrawals = ref<Withdrawal[]>([]);
const paymentAccountId = ref<number | null>(null);
const amount = ref(100);
const message = ref('');

async function load() {
  const [accountList, withdrawalPage] = await Promise.all([api.paymentAccounts(), api.withdrawals()]);
  accounts.value = accountList;
  withdrawals.value = withdrawalPage.items;
  paymentAccountId.value = accounts.value[0]?.id || null;
}

async function submit() {
  if (!paymentAccountId.value) {
    message.value = '请先添加收款方式';
    return;
  }
  try {
    await api.createWithdrawal({ amount: amount.value, paymentAccountId: paymentAccountId.value });
    message.value = '提现申请已提交';
    await load();
  } catch (error) {
    message.value = error instanceof Error ? error.message : '提交失败';
  }
}

onMounted(load);
</script>

<template>
  <section class="panel section">
    <h2>申请提现</h2>
    <div class="form-grid">
      <label class="field">
        <span>提现金额</span>
        <input v-model.number="amount" type="number" min="1" />
      </label>
      <label class="field">
        <span>收款方式</span>
        <select v-model="paymentAccountId">
          <option v-for="item in accounts" :key="item.id" :value="item.id">{{ item.accountName }} · {{ item.accountNoMasked }}</option>
        </select>
      </label>
      <button class="primary-button" type="button" @click="submit">提交提现</button>
    </div>
    <p v-if="message" class="message">{{ message }}</p>
  </section>

  <section class="list">
    <article v-for="item in withdrawals" :key="item.id" class="record-card">
      <div class="row-between">
        <h3>¥{{ item.amount.toFixed(2) }}</h3>
        <span class="badge">{{ item.status }}</span>
      </div>
      <p class="muted">{{ item.createdAt }}</p>
    </article>
    <EmptyState v-if="withdrawals.length === 0" text="暂无提现记录" />
  </section>
</template>
