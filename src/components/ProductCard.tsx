import React from 'react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  onBuy: (product: Product) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onBuy }) => {
  return (
    <div className="product-card" onClick={() => onBuy(product)}>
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
};

export default ProductCard;
