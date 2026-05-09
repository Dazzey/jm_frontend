<script setup lang="ts">
import { onMounted, ref } from 'vue';
import { api } from '@/api/platform';
import EmptyState from '@/components/EmptyState.vue';
import { useAuthStore } from '@/stores/auth';
import type { User } from '@/types';

const auth = useAuthStore();
const team = ref<User[]>([]);

onMounted(async () => {
  const data = await api.team();
  team.value = data.items;
});
</script>

<template>
  <section class="section hero-band">
    <h2>邀请码 {{ auth.user?.inviteCode || '-' }}</h2>
    <p>分享邀请码给新会员，后续可在这里查看直接邀请成员。</p>
  </section>

  <section class="list">
    <article v-for="item in team" :key="item.id" class="record-card">
      <div class="row-between">
        <h3>{{ item.username }}</h3>
        <span class="badge">{{ item.status }}</span>
      </div>
      <p class="muted">{{ item.maskedPhone }} · {{ item.createdAt }}</p>
    </article>
    <EmptyState v-if="team.length === 0" text="暂无团队成员" />
  </section>
</template>
