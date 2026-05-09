<script setup lang="ts">
import { onMounted, ref } from 'vue';
import { RouterLink } from 'vue-router';
import { ChevronRight, MapPin, QrCode, Users, WalletCards } from 'lucide-vue-next';
import { api } from '@/api/platform';
import { useAuthStore } from '@/stores/auth';
import type { User } from '@/types';

const auth = useAuthStore();
const profile = ref<User | null>(auth.user);
const username = ref(auth.user?.username || '');
const message = ref('');

const menu = [
  { label: '收货地址', path: '/addresses', icon: MapPin },
  { label: '收款方式', path: '/payment-accounts', icon: QrCode },
  { label: '资产中心', path: '/wallet', icon: WalletCards },
  { label: '我的团队', path: '/team', icon: Users },
];

onMounted(async () => {
  profile.value = await api.profile();
  username.value = profile.value.username;
  auth.updateUser(profile.value);
});

async function save() {
  if (!username.value) return;
  try {
    profile.value = await api.updateProfile({ username: username.value });
    auth.updateUser(profile.value);
    message.value = '资料已保存';
  } catch (error) {
    message.value = error instanceof Error ? error.message : '保存失败';
  }
}
</script>

<template>
  <section class="section hero-band">
    <h2>{{ profile?.username || 'JM 用户' }}</h2>
    <p>{{ profile?.maskedPhone }} · 邀请码 {{ profile?.inviteCode }}</p>
  </section>

  <section class="section stat-grid">
    <div class="stat-tile">
      <span>余额</span>
      <strong>¥{{ (profile?.wallet?.balance || 0).toFixed(2) }}</strong>
    </div>
    <div class="stat-tile">
      <span>奖金</span>
      <strong>¥{{ (profile?.wallet?.bonusBalance || 0).toFixed(2) }}</strong>
    </div>
  </section>

  <section class="section panel">
    <h2>资料设置</h2>
    <div class="form-grid">
      <label class="field">
        <span>昵称</span>
        <input v-model.trim="username" placeholder="请输入昵称" />
      </label>
      <button class="primary-button" type="button" @click="save">保存资料</button>
    </div>
    <p v-if="message" class="message">{{ message }}</p>
  </section>

  <section class="list">
    <RouterLink v-for="item in menu" :key="item.path" :to="item.path" class="quick-tile">
      <span style="display:flex;align-items:center;gap:8px">
        <component :is="item.icon" :size="18" />
        {{ item.label }}
      </span>
      <ChevronRight :size="18" />
    </RouterLink>
  </section>
</template>
