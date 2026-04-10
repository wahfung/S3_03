import { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProductCard from './components/ProductCard';
import Footer from './components/Footer';
import BuyModal from './components/BuyModal';
import OrderQueryModal from './components/OrderQueryModal';
import ToastContainer, { useToast } from './components/Toast';
import { products } from './store/data';
import { Product, Order } from './types';
import './App.css';

function App() {
  const [isBuyModalOpen, setIsBuyModalOpen] = useState(false);
  const [isOrderModalOpen, setIsOrderModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const { toasts, showToast, removeToast } = useToast();

  const handleBuy = (product: Product) => {
    setSelectedProduct(product);
    setIsBuyModalOpen(true);
  };

  const handleOrderCreated = (order: Order) => {
    console.log('Order created:', order);
  };

  return (
    <div className="container">
      <Navbar onOrderQuery={() => setIsOrderModalOpen(true)} />
      
      <Hero />
      
      <div className="products-grid">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} onBuy={handleBuy} />
        ))}
      </div>
      
      <Footer />
      
      <BuyModal
        isOpen={isBuyModalOpen}
        onClose={() => setIsBuyModalOpen(false)}
        product={selectedProduct}
        showToast={showToast}
        onOrderCreated={handleOrderCreated}
      />
      
      <OrderQueryModal
        isOpen={isOrderModalOpen}
        onClose={() => setIsOrderModalOpen(false)}
        showToast={showToast}
      />
      
      <ToastContainer toasts={toasts} removeToast={removeToast} />
    </div>
  );
}

export default App;
