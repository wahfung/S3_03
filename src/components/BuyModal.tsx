import React, { useState } from "react";
import type { Product, Order } from "../types";
import { useToast } from "./Toast";

interface BuyModalProps {
  isOpen: boolean;
  product: Product | null;
  onClose: () => void;
  onOrderCreated: (orderId: string, order: Order) => void;
}

const BuyModal: React.FC<BuyModalProps> = ({
  isOpen,
  product,
  onClose,
  onOrderCreated,
}) => {
  const [email, setEmail] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [payMethod, setPayMethod] = useState("alipay");
  const [showResult, setShowResult] = useState(false);
  const [orderResult, setOrderResult] = useState<{
    orderId: string;
    cardKeys: string[];
  } | null>(null);
  const { showToast } = useToast();

  const handleSubmit = () => {
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      showToast("请输入有效邮箱地址", "error");
      return;
    }

    if (!product) return;

    const orderId = "ORD" + Date.now();
    const cardKeys: string[] = [];
    for (let i = 0; i < quantity; i++) {
      cardKeys.push(
        `KEY-${Math.random().toString(36).substr(2, 8).toUpperCase()}-${Date.now().toString(36).toUpperCase()}`,
      );
    }

    const order: Order = {
      id: orderId,
      product: product.name,
      amount: product.price * quantity,
      email: email,
      status: "已完成",
      cardKey: cardKeys.join("\n"),
      createdAt: new Date().toLocaleString("zh-CN"),
    };

    onOrderCreated(orderId, order);
    setOrderResult({ orderId, cardKeys });
    setShowResult(true);
    showToast("支付成功，卡密已生成", "success");
  };

  const copyKey = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      showToast("卡密已复制", "success");
    } catch {
      showToast("复制失败，请手动复制", "error");
    }
  };

  const handleClose = () => {
    setEmail("");
    setQuantity(1);
    setPayMethod("alipay");
    setShowResult(false);
    setOrderResult(null);
    onClose();
  };

  if (!product) return null;

  return (
    <div className={`modal ${isOpen ? "active" : ""}`}>
      <div className="modal-content">
        <div className="modal-header">
          <h3 className="modal-title">购买商品</h3>
          <button className="modal-close" onClick={handleClose}>
            &times;
          </button>
        </div>
        {!showResult ? (
          <>
            <div className="product-info-preview">
              <div className="product-name">{product.name}</div>
              <div className="product-desc-small">{product.desc}</div>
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
                value={payMethod}
                onChange={(e) => setPayMethod(e.target.value)}
              >
                <option value="alipay">支付宝</option>
                <option value="wechat">微信支付</option>
              </select>
            </div>
            <div className="total-price">
              应付: ¥{(product.price * quantity).toFixed(2)}
            </div>
            <button className="btn" onClick={handleSubmit}>
              立即支付
            </button>
          </>
        ) : (
          orderResult && (
            <div className="result-success">
              <div className="result-icon">✅</div>
              <div className="result-title">支付成功</div>
              <div className="result-desc">订单号: {orderResult.orderId}</div>
              <div>
                <div className="form-label">您的卡密:</div>
                <div className="card-key-box">
                  {orderResult.cardKeys.map((key, i) => (
                    <div key={i}>{key}</div>
                  ))}
                </div>
              </div>
              <button
                className="btn btn-copy"
                onClick={() => copyKey(orderResult.cardKeys.join("\n"))}
              >
                复制卡密
              </button>
            </div>
          )
        )}
      </div>
    </div>
  );
};

export default BuyModal;
