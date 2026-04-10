interface PayResultProps {
  orderId: string;
  cardKeys: string[];
  onClose: () => void;
  onCopySuccess: () => void;
  onCopyError: () => void;
}

export function PayResult({
  orderId,
  cardKeys,
  onClose,
  onCopySuccess,
  onCopyError,
}: PayResultProps) {
  const copyKey = () => {
    navigator.clipboard
      .writeText(cardKeys.join("\n"))
      .then(() => {
        onCopySuccess();
      })
      .catch(() => {
        onCopyError();
      });
  };

  return (
    <div className="modal active" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h3 className="modal-title">支付成功</h3>
          <button className="modal-close" onClick={onClose}>
            &times;
          </button>
        </div>
        <div className="result-success">
          <div className="result-icon">✅</div>
          <div className="result-title">支付成功</div>
          <div className="result-desc">订单号: {orderId}</div>
          <div style={{ textAlign: "left", marginBottom: "16px" }}>
            <div className="form-label">您的卡密:</div>
            <div className="card-key-box">
              {cardKeys.map((key, index) => (
                <div key={index}>{key}</div>
              ))}
            </div>
          </div>
          <button className="btn btn-copy" onClick={copyKey}>
            复制卡密
          </button>
        </div>
      </div>
    </div>
  );
}
