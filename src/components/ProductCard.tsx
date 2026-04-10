import type { Product } from '../types';

interface ProductCardProps {
  product: Product;
  onClick: () => void;
}

export function ProductCard({ product, onClick }: ProductCardProps) {
  return (
    <div className="product-card" onClick={onClick}>
      <div className="product-image">{product.icon}</div>
      <div className="product-info">
        <div className="product-name">{product.name}</div>
        <div className="product-desc">{product.desc}</div>
        <div className="product-meta">
          <span className="product-price">¥{product.price.toFixed(2)}</span>
          <span className="product-stock">库存: {product.stock}</span>
        </div>
        <button className="btn">立即购买</button>
      </div>
    </div>
  );
}
