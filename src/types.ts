export interface User {
  id: number;
  phone: string;
  maskedPhone: string;
  username: string;
  inviteCode: string;
  status: string;
  createdAt?: string;
  wallet?: WalletSummary;
}

export interface WalletSummary {
  balance: number;
  bonusBalance: number;
  frozenAmount: number;
}

export interface Product {
  id: number;
  title: string;
  coverUrl: string;
  price: number;
  stock: number;
  sales: number;
  description: string;
}

export interface Banner {
  id: number;
  title: string;
  imageUrl: string;
  linkUrl: string;
}

export interface PageResult<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
}

export interface Order {
  id: number;
  orderNo: string;
  productId: number;
  productTitle: string;
  quantity: number;
  totalAmount: number;
  status: string;
  payStatus: string;
  addressId: number | null;
  createdAt: string;
}

export interface Consign {
  id: number;
  consignNo: string;
  productId: number;
  productTitle: string;
  quantity: number;
  amount: number;
  status: string;
  createdAt: string;
}

export interface Address {
  id: number;
  name: string;
  phone: string;
  maskedPhone: string;
  province: string;
  city: string;
  district: string;
  detail: string;
  isDefault: boolean;
}

export interface PaymentAccount {
  id: number;
  type: string;
  accountName: string;
  accountNoMasked: string;
  bankName: string;
  isDefault: boolean;
}

export interface Transaction {
  id: number;
  type: string;
  direction: string;
  amount: number;
  remark: string;
  createdAt: string;
}

export interface Coupon {
  id: number;
  name: string;
  amount: number;
  minAmount: number;
  status: string;
  expiredAt: string;
}

export interface Withdrawal {
  id: number;
  amount: number;
  paymentAccountId: number;
  status: string;
  rejectReason: string;
  createdAt: string;
}
