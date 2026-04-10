import React, { useState } from 'react';
import Modal from './Modal';
import { Product, Order } from '../types';
import { generateCardKey, generateOrderId, ordersDB } from '../store/data';

interface BuyModalProps {
  isOpen: boolean;
  onClose: () => void;
  product: Product | null;
  showToast: (message: string, type: 'success' | 'error') => void;
  onOrderCreated: (order: Order) => void;
}

const BuyModal: React.FC<BuyModalProps> = ({ isOpen, onClose, product, showToast, onOrderCreated }) => {
  const [email, setEmail] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [payMethod, setPayMethod] = useState('alipay');
  const [isPaid, setIsPaid] = useState(false);
  const [cardKeys, setCardKeys] = useState<string[]>([]);
  const [orderId, setOrderId] = useState('');

  const resetForm = () => {
    setEmail('');
    setQuantity(1);
    setPayMethod('alipay');
    setIsPaid(false);
    setCardKeys([]);
    setOrderId('');
  };

  const handleClose = () => {
    resetForm();
    onClose();
  };

  const handleSubmit = () => {
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      showToast('请输入有效邮箱地址', 'error');
      return;
    }

    if (!product) return;

    const newOrderId = generateOrderId();
    const keys: string[] = [];
    for (let i = 0; i < quantity; i++) {
      keys.push(generateCardKey());
    }

    const newOrder: Order = {
      id: newOrderId,
      product: product.name,
      amount: product.price * quantity,
      email: email,
      status: "已完成",
      cardKey: keys.join('\n'),
      createdAt: new Date().toLocaleString('zh-CN')
    };

    ordersDB[newOrderId] = newOrder;
    onOrderCreated(newOrder);

    setCardKeys(keys);
    setOrderId(newOrderId);
    setIsPaid(true);
    showToast('支付成功，卡密已生成', 'success');
  };

  const copyKeys = () => {
    navigator.clipboard.writeText(cardKeys.join('\n')).then(() => {
      showToast('卡密已复制', 'success');
    }).catch(() => {
      showToast('复制失败，请手动复制', 'error');
    });
  };

  if (!product) return null;

  return (
    <Modal isOpen={isOpen} onClose={handleClose} title="购买商品">
      {!isPaid ? (
        <div id="buyForm">
          <div className="product-info">
            <div style={{ background: 'var(--gray-50)', padding: '16px', borderRadius: '8px', marginBottom: '20px' }}>
              <div style={{ fontWeight: 600, fontSize: '1.125rem', marginBottom: '4px' }}>{product.name}</div>
              <div style={{ color: 'var(--gray-500)', fontSize: '0.875rem' }}>{product.desc}</div>
            </div>
          </div>
          <div className="form-group">
            <label className="form-label">邮箱地址</label>
            <input
              type="email"
              className="form-input"
              placeholder="用于接收卡密"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div className="form-group">
            <label className="form-label">购买数量</label>
            <input
              type="number"
              className="form-input"
              value={quantity}
              min={1}
              max={10}
              onChange={(e) => setQuantity(parseInt(e.target.value) || 1)}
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
          <div style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--danger)', marginBottom: '16px' }}>
            应付: ¥<span>{(product.price * quantity).toFixed(2)}</span>
          </div>
          <button className="btn" onClick={handleSubmit}>立即支付</button>
        </div>
      ) : (
        <div className="result-success">
          <div className="result-icon">✅</div>
          <div className="result-title">支付成功</div>
          <div className="result-desc">订单号: {orderId}</div>
          <div style={{ textAlign: 'left', marginBottom: '16px' }}>
            <div className="form-label">您的卡密:</div>
            <div className="card-key-box">{cardKeys.join('<br/>')}</div>
          </div>
          <button className="btn btn-copy" onClick={copyKeys}>复制卡密</button>
        </div>
      )}
    </Modal>
  );
};

export default BuyModal;
