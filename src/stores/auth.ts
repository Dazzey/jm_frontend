import { defineStore } from 'pinia';
import type { User } from '@/types';

function readUser() {
  const raw = localStorage.getItem('jm_user');
  if (!raw) return null;
  try {
    return JSON.parse(raw) as User;
  } catch {
    return null;
  }
}

export const useAuthStore = defineStore('auth', {
  state: () => ({
    token: localStorage.getItem('jm_token') || '',
    user: readUser() as User | null,
  }),
  getters: {
    isLoggedIn: state => Boolean(state.token),
  },
  actions: {
    setSession(token: string, user: User) {
      this.token = token;
      this.user = user;
      localStorage.setItem('jm_token', token);
      localStorage.setItem('jm_user', JSON.stringify(user));
    },
    updateUser(user: User) {
      this.user = user;
      localStorage.setItem('jm_user', JSON.stringify(user));
    },
    logout() {
      this.token = '';
      this.user = null;
      localStorage.removeItem('jm_token');
      localStorage.removeItem('jm_user');
    },
  },
});
