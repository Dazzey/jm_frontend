import { del, get, post, put } from './client';
import type {
  Address,
  Banner,
  Consign,
  Coupon,
  Order,
  PageResult,
  PaymentAccount,
  Product,
  Transaction,
  User,
  WalletSummary,
  Withdrawal,
} from '@/types';

interface Session {
  token: string;
  user: User;
}

export interface HomePayload {
  banners: Banner[];
  notice: string;
  quickActions: Array<{ label: string; path: string }>;
  products: Product[];
}

export const api = {
  login: (payload: Record<string, unknown>) => post<Session>('/auth/login', payload),
  register: (payload: Record<string, unknown>) => post<Session>('/auth/register', payload),
  me: () => get<User>('/auth/me'),
  home: () => get<HomePayload>('/home'),
  products: () => get<PageResult<Product>>('/products'),
  product: (id: number) => get<Product>(`/products/${id}`),
  createOrder: (payload: Record<string, unknown>) => post<Order>('/orders', payload),
  orders: () => get<PageResult<Order>>('/orders'),
  order: (id: number) => get<Order>(`/orders/${id}`),
  cancelOrder: (id: number) => post<Order>(`/orders/${id}/cancel`),
  createConsign: (payload: Record<string, unknown>) => post<Consign>('/consigns', payload),
  consigns: () => get<PageResult<Consign>>('/consigns'),
  profile: () => get<User>('/user/profile'),
  updateProfile: (payload: Record<string, unknown>) => put<User>('/user/profile', payload),
  team: () => get<PageResult<User>>('/user/team'),
  addresses: () => get<Address[]>('/addresses'),
  createAddress: (payload: Record<string, unknown>) => post<Address>('/addresses', payload),
  updateAddress: (id: number, payload: Record<string, unknown>) => put<Address>(`/addresses/${id}`, payload),
  deleteAddress: (id: number) => del<Record<string, never>>(`/addresses/${id}`),
  setDefaultAddress: (id: number) => post<Address>(`/addresses/${id}/default`),
  paymentAccounts: () => get<PaymentAccount[]>('/payment-accounts'),
  createPaymentAccount: (payload: Record<string, unknown>) => post<PaymentAccount>('/payment-accounts', payload),
  updatePaymentAccount: (id: number, payload: Record<string, unknown>) => put<PaymentAccount>(`/payment-accounts/${id}`, payload),
  deletePaymentAccount: (id: number) => del<Record<string, never>>(`/payment-accounts/${id}`),
  walletSummary: () => get<WalletSummary>('/wallet/summary'),
  transactions: () => get<PageResult<Transaction>>('/wallet/transactions'),
  coupons: () => get<PageResult<Coupon>>('/wallet/coupons'),
  bonuses: () => get<PageResult<Transaction>>('/wallet/bonuses'),
  withdrawals: () => get<PageResult<Withdrawal>>('/withdrawals'),
  createWithdrawal: (payload: Record<string, unknown>) => post<Withdrawal>('/withdrawals', payload),
};
