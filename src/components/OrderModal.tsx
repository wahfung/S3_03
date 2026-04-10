import React, { useState } from "react";
import type { Order } from "../types";
import { useToast } from "./Toast";

interface OrderModalProps {
  isOpen: boolean;
  onClose: () => void;
  orders: Record<string, Order>;
}

const OrderModal: React.FC<OrderModalProps> = ({ isOpen, onClose, orders }) => {
  const [orderId, setOrderId] = useState("");
  const [orderResult, setOrderResult] = useState<Order | null | undefined>(
    undefined,
  );
  const { showToast } = useToast();

  const handleQuery = () => {
    if (!orderId.trim()) {
      showToast("请输入订单号", "error");
      return;
    }
    setOrderResult(orders[orderId.trim()]);
  };

  const handleClose = () => {
    setOrderId("");
    setOrderResult(undefined);
    onClose();
  };

  return (
    <div className={`modal ${isOpen ? "active" : ""}`}>
      <div className="modal-content">
        <div className="modal-header">
          <h3 className="modal-title">订单查询</h3>
          <button className="modal-close" onClick={handleClose}>
            &times;
          </button>
        </div>
        <div className="form-group">
          <label className="form-label">订单号</label>
          <input
            type="text"
            className="form-input"
            value={orderId}
            onChange={(e) => setOrderId(e.target.value)}
            placeholder="请输入订单号"
          />
        </div>
        <button className="btn" onClick={handleQuery}>
          查询
        </button>
        {orderResult !== undefined && (
          <div className="order-result">
            {orderResult ? (
              <>
                <div className="order-info">
                  <div className="order-row">
                    <span>订单号</span>
                    <span>{orderResult.id}</span>
                  </div>
                  <div className="order-row">
                    <span>商品</span>
                    <span>{orderResult.product}</span>
                  </div>
                  <div className="order-row">
                    <span>金额</span>
                    <span>¥{orderResult.amount.toFixed(2)}</span>
                  </div>
                  <div className="order-row">
                    <span>状态</span>
                    <span style={{ color: "var(--success)" }}>
                      {orderResult.status}
                    </span>
                  </div>
                  <div className="order-row">
                    <span>时间</span>
                    <span>{orderResult.createdAt}</span>
                  </div>
                </div>
                <div style={{ marginTop: "16px" }}>
                  <div className="form-label">卡密:</div>
                  <div className="card-key-box">
                    {orderResult.cardKey.split("\n").map((key, i) => (
                      <div key={i}>{key}</div>
                    ))}
                  </div>
                </div>
              </>
            ) : (
              <div className="not-found">未找到该订单</div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default OrderModal;
