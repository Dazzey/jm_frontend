<script setup lang="ts">
import { computed, reactive, ref } from 'vue';
import { RouterLink, useRoute, useRouter } from 'vue-router';
import { api } from '@/api/platform';
import { useAuthStore } from '@/stores/auth';

const route = useRoute();
const router = useRouter();
const auth = useAuthStore();
const loading = ref(false);
const message = ref('');
const form = reactive({
  phone: '13800138000',
  password: '123456',
  username: '',
  inviteCode: '',
});

const mode = computed(() => String(route.name || 'login'));
const title = computed(() => {
  if (mode.value === 'register') return '创建 JM 商贸账号';
  if (mode.value === 'reset') return '重置登录密码';
  return '欢迎回来';
});

async function submit() {
  message.value = '';
  loading.value = true;
  try {
    if (mode.value === 'reset') {
      message.value = '演示版已开启默认密码重置流程，请联系管理员确认身份后处理。';
      return;
    }
    const payload = {
      phone: form.phone,
      password: form.password,
      username: form.username || undefined,
      inviteCode: form.inviteCode || undefined,
    };
    const session = mode.value === 'register' ? await api.register(payload) : await api.login(payload);
    auth.setSession(session.token, session.user);
    await router.replace('/');
  } catch (error) {
    message.value = error instanceof Error ? error.message : '操作失败';
  } finally {
    loading.value = false;
  }
}
</script>

<template>
  <main class="auth-shell">
    <section class="auth-card">
      <p class="eyebrow">JM 商贸</p>
      <h1>{{ title }}</h1>
      <p class="muted">采购、寄售、资产和团队管理的一体化 H5 工作台。</p>

      <form class="form-grid section" @submit.prevent="submit">
        <label class="field">
          <span>手机号</span>
          <input v-model.trim="form.phone" inputmode="tel" placeholder="请输入手机号" />
        </label>
        <label v-if="mode === 'register'" class="field">
          <span>昵称</span>
          <input v-model.trim="form.username" placeholder="请输入昵称" />
        </label>
        <label v-if="mode === 'register'" class="field">
          <span>邀请码</span>
          <input v-model.trim="form.inviteCode" placeholder="可选" />
        </label>
        <label class="field">
          <span>密码</span>
          <input v-model.trim="form.password" type="password" placeholder="请输入密码" />
        </label>
        <button class="primary-button" type="submit" :disabled="loading">
          {{ loading ? '处理中...' : mode === 'register' ? '注册并登录' : mode === 'reset' ? '提交申请' : '登录' }}
        </button>
      </form>

      <p v-if="message" class="message">{{ message }}</p>
      <div class="auth-links">
        <RouterLink to="/login">登录</RouterLink>
        <RouterLink to="/register">注册</RouterLink>
        <RouterLink to="/reset">忘记密码</RouterLink>
      </div>
    </section>
  </main>
</template>
