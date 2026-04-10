import { useState } from 'react';
import type { Order } from '../types';

interface OrderQueryModalProps {
  isOpen: boolean;
  onClose: () => void;
  onQuery: (orderId: string) => Order | undefined;
}

export function OrderQueryModal({ isOpen, onClose, onQuery }: OrderQueryModalProps) {
  const [orderId, setOrderId] = useState('');
  const [order, setOrder] = useState<Order | null>(null);
  const [searched, setSearched] = useState(false);

  if (!isOpen) return null;

  const handleQuery = () => {
    if (!orderId.trim()) {
      alert('请输入订单号');
      return;
    }
    const result = onQuery(orderId.trim());
    setOrder(result || null);
    setSearched(true);
  };

  const handleClose = () => {
    setOrderId('');
    setOrder(null);
    setSearched(false);
    onClose();
  };

  return (
    <div className="modal active" onClick={handleClose}>
      <div className="modal-content" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <h3 className="modal-title">订单查询</h3>
          <button className="modal-close" onClick={handleClose}>&times;</button>
        </div>
        <div className="form-group">
          <label className="form-label">订单号</label>
          <input
            type="text"
            className="form-input"
            value={orderId}
            onChange={e => setOrderId(e.target.value)}
            placeholder="请输入订单号"
          />
        </div>
        <button className="btn" onClick={handleQuery}>查询</button>
        
        {searched && (
          <div id="orderResult" style={{ marginTop: '16px' }}>
            {order ? (
              <div className="order-result">
                <div className="order-info">
                  <div className="order-row"><span>订单号</span><span>{order.id}</span></div>
                  <div className="order-row"><span>商品</span><span>{order.product}</span></div>
                  <div className="order-row"><span>金额</span><span>¥{order.amount.toFixed(2)}</span></div>
                  <div className="order-row"><span>状态</span><span style={{ color: 'var(--success)' }}>{order.status}</span></div>
                  <div className="order-row"><span>时间</span><span>{order.createdAt}</span></div>
                </div>
                <div style={{ marginTop: '16px' }}>
                  <div className="form-label">卡密:</div>
                  <div className="card-key-box">
                    {order.cardKey.split('\n').map((key, index) => (
                      <div key={index}>{key}</div>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <div style={{ textAlign: 'center', padding: '24px', color: 'var(--gray-500)' }}>
                未找到该订单
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
