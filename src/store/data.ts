import { Product, Order } from '../types';

export const products: Product[] = [
  { id: 1, name: "Steam 50元充值卡", desc: "Steam平台通用充值卡", price: 50.00, stock: 156, icon: "🎮" },
  { id: 2, name: "网易云音乐VIP年卡", desc: "黑胶VIP会员365天", price: 88.00, stock: 89, icon: "🎵" },
  { id: 3, name: "Office 365 家庭版", desc: "正版Office一年授权", price: 298.00, stock: 45, icon: "💼" },
  { id: 4, name: "腾讯视频VIP季卡", desc: "腾讯视频会员90天", price: 45.00, stock: 234, icon: "📺" },
  { id: 5, name: "Windows 11 Pro", desc: "正版激活密钥永久", price: 298.00, stock: 89, icon: "💻" },
  { id: 6, name: "B站大会员年卡", desc: "哔哩哔哩大会员365天", price: 98.00, stock: 345, icon: "📱" }
];

export const ordersDB: Record<string, Order> = {
  "ORD20240209001": {
    id: "ORD20240209001",
    product: "Steam 50元充值卡",
    amount: 50.00,
    email: "test@example.com",
    status: "已完成",
    cardKey: "STEAM-ABCD-EFGH-1234",
    createdAt: "2024-02-09 10:30:00"
  }
};

export const generateCardKey = (): string => {
  return `KEY-${Math.random().toString(36).substr(2, 8).toUpperCase()}-${Date.now().toString(36).toUpperCase()}`;
};

export const generateOrderId = (): string => {
  return 'ORD' + Date.now();
};
