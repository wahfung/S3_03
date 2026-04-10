import { useState, useEffect, useRef } from "react";
import type { Product } from "../types";

interface BuyModalProps {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (email: string, quantity: number, paymentMethod: string) => void;
}

export function BuyModal({
  product,
  isOpen,
  onClose,
  onSubmit,
}: BuyModalProps) {
  const [email, setEmail] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [paymentMethod, setPaymentMethod] = useState("alipay");
  const isFirstOpen = useRef(true);

  useEffect(() => {
    if (isOpen && isFirstOpen.current) {
      isFirstOpen.current = false;
    }
    if (isOpen) {
      // 使用 requestAnimationFrame 避免同步 setState 警告
      requestAnimationFrame(() => {
        setEmail("");
        setQuantity(1);
        setPaymentMethod("alipay");
      });
    }
  }, [isOpen]);

  if (!isOpen || !product) return null;

  const totalPrice = (product.price * quantity).toFixed(2);

  const handleSubmit = () => {
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      alert("请输入有效邮箱地址");
      return;
    }
    onSubmit(email, quantity, paymentMethod);
  };

  return (
    <div className="modal active" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h3 className="modal-title">购买商品</h3>
          <button className="modal-close" onClick={onClose}>
            &times;
          </button>
        </div>
        <div id="buyForm">
          <div className="product-info-modal">
            <div
              style={{
                fontWeight: 600,
                fontSize: "1.125rem",
                marginBottom: "4px",
              }}
            >
              {product.name}
            </div>
            <div style={{ color: "var(--gray-500)", fontSize: "0.875rem" }}>
              {product.desc}
            </div>
          </div>
          <div className="form-group">
            <label className="form-label">邮箱地址</label>
            <input
              type="email"
              className="form-input"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="用于接收卡密"
            />
          </div>
          <div className="form-group">
            <label className="form-label">购买数量</label>
            <input
              type="number"
              className="form-input"
              value={quantity}
              onChange={(e) =>
                setQuantity(
                  Math.max(1, Math.min(10, parseInt(e.target.value) || 1)),
                )
              }
              min="1"
              max="10"
            />
          </div>
          <div className="form-group">
            <label className="form-label">支付方式</label>
            <select
              className="form-select"
              value={paymentMethod}
              onChange={(e) => setPaymentMethod(e.target.value)}
            >
              <option value="alipay">支付宝</option>
              <option value="wechat">微信支付</option>
            </select>
          </div>
          <div
            style={{
              fontSize: "1.25rem",
              fontWeight: 700,
              color: "var(--danger)",
              marginBottom: "16px",
            }}
          >
            应付: ¥<span>{totalPrice}</span>
          </div>
          <button className="btn" onClick={handleSubmit}>
            立即支付
          </button>
        </div>
      </div>
    </div>
  );
}
