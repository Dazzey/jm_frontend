<script setup lang="ts">
import { onMounted, ref } from 'vue';
import { RouterLink } from 'vue-router';
import { api } from '@/api/platform';
import EmptyState from '@/components/EmptyState.vue';
import type { Coupon, Transaction, WalletSummary } from '@/types';

const summary = ref<WalletSummary>({ balance: 0, bonusBalance: 0, frozenAmount: 0 });
const transactions = ref<Transaction[]>([]);
const coupons = ref<Coupon[]>([]);
const bonuses = ref<Transaction[]>([]);

onMounted(async () => {
  const [wallet, txPage, couponPage, bonusPage] = await Promise.all([
    api.walletSummary(),
    api.transactions(),
    api.coupons(),
    api.bonuses(),
  ]);
  summary.value = wallet;
  transactions.value = txPage.items;
  coupons.value = couponPage.items;
  bonuses.value = bonusPage.items;
});
</script>

<template>
  <section class="section stat-grid">
    <div class="stat-tile">
      <span>可用余额</span>
      <strong>¥{{ summary.balance.toFixed(2) }}</strong>
    </div>
    <div class="stat-tile">
      <span>奖金</span>
      <strong>¥{{ summary.bonusBalance.toFixed(2) }}</strong>
    </div>
    <div class="stat-tile">
      <span>冻结</span>
      <strong>¥{{ summary.frozenAmount.toFixed(2) }}</strong>
    </div>
    <RouterLink to="/withdrawals" class="quick-tile">申请提现</RouterLink>
  </section>

  <section class="section panel">
    <h2>资金流水</h2>
    <article v-for="item in transactions" :key="item.id" class="row-between">
      <span>{{ item.remark }}</span>
      <strong :class="item.direction === 'in' ? 'price' : ''">{{ item.direction === 'in' ? '+' : '-' }}¥{{ item.amount.toFixed(2) }}</strong>
    </article>
    <EmptyState v-if="transactions.length === 0" text="暂无资金流水" />
  </section>

  <section class="section panel">
    <h2>优惠券</h2>
    <article v-for="item in coupons" :key="item.id" class="record-card">
      <div class="row-between">
        <h3>{{ item.name }}</h3>
        <strong class="price">¥{{ item.amount.toFixed(2) }}</strong>
      </div>
      <p class="muted">满 ¥{{ item.minAmount.toFixed(2) }} 可用 · {{ item.expiredAt }} 到期</p>
    </article>
    <EmptyState v-if="coupons.length === 0" text="暂无优惠券" />
  </section>

  <section class="section panel">
    <h2>奖金明细</h2>
    <article v-for="item in bonuses" :key="item.id" class="row-between">
      <span>{{ item.remark }}</span>
      <strong class="price">¥{{ item.amount.toFixed(2) }}</strong>
    </article>
    <EmptyState v-if="bonuses.length === 0" text="暂无奖金记录" />
  </section>
</template>
