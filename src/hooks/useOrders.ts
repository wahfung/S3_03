import { useState, useCallback } from 'react';
import type { Order } from '../types';
import { initialOrders } from '../data/products';

export function useOrders() {
  const [orders, setOrders] = useState<Record<string, Order>>(initialOrders);

  const addOrder = useCallback((order: Order) => {
    setOrders(prev => ({ ...prev, [order.id]: order }));
  }, []);

  const getOrder = useCallback((orderId: string): Order | undefined => {
    return orders[orderId];
  }, [orders]);

  const generateOrderId = useCallback((): string => {
    return 'ORD' + Date.now();
  }, []);

  const generateCardKeys = useCallback((quantity: number): string[] => {
    const keys: string[] = [];
    for (let i = 0; i < quantity; i++) {
      keys.push(`KEY-${Math.random().toString(36).substr(2, 8).toUpperCase()}-${Date.now().toString(36).toUpperCase()}`);
    }
    return keys;
  }, []);

  return {
    orders,
    addOrder,
    getOrder,
    generateOrderId,
    generateCardKeys
  };
}
