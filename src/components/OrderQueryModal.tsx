import React, { useState } from 'react';
import Modal from './Modal';
import { Order } from '../types';
import { ordersDB } from '../store/data';

interface OrderQueryModalProps {
  isOpen: boolean;
  onClose: () => void;
  showToast: (message: string, type: 'success' | 'error') => void;
}

const OrderQueryModal: React.FC<OrderQueryModalProps> = ({ isOpen, onClose, showToast }) => {
  const [queryId, setQueryId] = useState('');
  const [order, setOrder] = useState<Order | null>(null);
  const [notFound, setNotFound] = useState(false);

  const handleQuery = () => {
    if (!queryId.trim()) {
      showToast('请输入订单号', 'error');
      return;
    }

    const foundOrder = ordersDB[queryId.trim()];
    if (foundOrder) {
      setOrder(foundOrder);
      setNotFound(false);
    } else {
      setOrder(null);
      setNotFound(true);
    }
  };

  const handleClose = () => {
    setQueryId('');
    setOrder(null);
    setNotFound(false);
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={handleClose} title="订单查询">
      <div className="form-group">
        <label className="form-label">订单号</label>
        <input
          type="text"
          className="form-input"
          placeholder="请输入订单号"
          value={queryId}
          onChange={(e) => setQueryId(e.target.value)}
        />
      </div>
      <button className="btn" onClick={handleQuery}>查询</button>
      
      {order && (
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
            <div className="card-key-box">{order.cardKey.split('\n').map((key, i) => <div key={i}>{key}</div>)}</div>
          </div>
        </div>
      )}
      
      {notFound && (
        <div style={{ textAlign: 'center', padding: '24px', color: 'var(--gray-500)' }}>未找到该订单</div>
      )}
    </Modal>
  );
};

export default OrderQueryModal;
