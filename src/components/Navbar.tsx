import React from 'react';

interface NavbarProps {
  onOrderQuery: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ onOrderQuery }) => {
  return (
    <nav className="navbar">
      <div className="logo">🔑 CardKey</div>
      <div className="nav-links">
        <a href="#" onClick={(e) => { e.preventDefault(); onOrderQuery(); }}>订单查询</a>
      </div>
    </nav>
  );
};

export default Navbar;
