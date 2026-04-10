import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ProductGrid } from './components/ProductGrid';
import { BuyModal } from './components/BuyModal';
import { PayResult } from './components/PayResult';
import { OrderQueryModal } from './components/OrderQueryModal';
import { Toast } from './components/Toast';
import { Footer } from './components/Footer';
import { products } from './data/products';
import { useOrders } from './hooks/useOrders';
import { useToast } from './hooks/useToast';
import type { Product, Order } from './types';
import './App.css';

function App() {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isBuyModalOpen, setIsBuyModalOpen] = useState(false);
  const [isOrderModalOpen, setIsOrderModalOpen] = useState(false);
  const [payResult, setPayResult] = useState<{ orderId: string; cardKeys: string[] } | null>(null);
  
  const { addOrder, getOrder, generateOrderId, generateCardKeys } = useOrders();
  const { toasts, showToast } = useToast();

  const handleProductClick = (product: Product) => {
    setSelectedProduct(product);
    setIsBuyModalOpen(true);
  };

  const handleBuySubmit = (email: string, quantity: number) => {
    if (!selectedProduct) return;

    const orderId = generateOrderId();
    const cardKeys = generateCardKeys(quantity);

    const order: Order = {
      id: orderId,
      product: selectedProduct.name,
      amount: selectedProduct.price * quantity,
      email: email,
      status: "已完成",
      cardKey: cardKeys.join('\n'),
      createdAt: new Date().toLocaleString('zh-CN')
    };

    addOrder(order);
    setIsBuyModalOpen(false);
    setPayResult({ orderId, cardKeys });
    showToast('支付成功，卡密已生成', 'success');
  };

  const handleOrderQuery = (orderId: string): Order | undefined => {
    return getOrder(orderId);
  };

  return (
    <div className="container">
      <Navbar onOrderQuery={() => setIsOrderModalOpen(true)} />
      <Hero />
      <ProductGrid products={products} onProductClick={handleProductClick} />
      <Footer />

      <BuyModal
        product={selectedProduct}
        isOpen={isBuyModalOpen}
        onClose={() => setIsBuyModalOpen(false)}
        onSubmit={handleBuySubmit}
      />

      {payResult && (
        <PayResult
          orderId={payResult.orderId}
          cardKeys={payResult.cardKeys}
          onClose={() => setPayResult(null)}
          onCopySuccess={() => showToast('卡密已复制', 'success')}
          onCopyError={() => showToast('复制失败，请手动复制', 'error')}
        />
      )}

      <OrderQueryModal
        isOpen={isOrderModalOpen}
        onClose={() => setIsOrderModalOpen(false)}
        onQuery={handleOrderQuery}
      />

      <Toast toasts={toasts} />
    </div>
  );
}

export default App;
