export interface Product {
  id: number;
  name: string;
  desc: string;
  price: number;
  stock: number;
  icon: string;
}

export interface Order {
  id: string;
  product: string;
  amount: number;
  email: string;
  status: string;
  cardKey: string;
  createdAt: string;
}

export type ToastType = 'success' | 'error';

export interface Toast {
  id: string;
  message: string;
  type: ToastType;
}
