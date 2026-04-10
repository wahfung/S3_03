import { useState } from "react";
import { ToastProvider } from "./components/Toast";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import ProductCard from "./components/ProductCard";
import Footer from "./components/Footer";
import BuyModal from "./components/BuyModal";
import OrderModal from "./components/OrderModal";
import { products, initialOrders } from "./data/mockData";
import type { Product, Order } from "./types";

function App() {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isBuyModalOpen, setIsBuyModalOpen] = useState(false);
  const [isOrderModalOpen, setIsOrderModalOpen] = useState(false);
  const [orders, setOrders] = useState<Record<string, Order>>(initialOrders);

  const handleBuyClick = (product: Product) => {
    setSelectedProduct(product);
    setIsBuyModalOpen(true);
  };

  const handleOrderCreated = (orderId: string, order: Order) => {
    setOrders((prev) => ({
      ...prev,
      [orderId]: order,
    }));
  };

  return (
    <ToastProvider>
      <div className="container">
        <Navbar onOrderQuery={() => setIsOrderModalOpen(true)} />
        <Hero />
        <div className="products-grid">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onBuy={() => handleBuyClick(product)}
            />
          ))}
        </div>
        <Footer />
      </div>
      <BuyModal
        isOpen={isBuyModalOpen}
        product={selectedProduct}
        onClose={() => setIsBuyModalOpen(false)}
        onOrderCreated={handleOrderCreated}
      />
      <OrderModal
        isOpen={isOrderModalOpen}
        onClose={() => setIsOrderModalOpen(false)}
        orders={orders}
      />
    </ToastProvider>
  );
}

export default App;
