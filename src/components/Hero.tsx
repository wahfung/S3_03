import React from 'react';

const Hero: React.FC = () => {
  return (
    <section className="hero">
      <h1>数字卡密自动发卡平台</h1>
      <p>安全快捷的虚拟商品交易，支付成功即时发货</p>
      <div className="stats">
        <div className="stat-item">
          <div className="stat-value">50,000+</div>
          <div className="stat-label">累计交易</div>
        </div>
        <div className="stat-item">
          <div className="stat-value">99.9%</div>
          <div className="stat-label">成功率</div>
        </div>
        <div className="stat-item">
          <div className="stat-value">24/7</div>
          <div className="stat-label">自动发货</div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
