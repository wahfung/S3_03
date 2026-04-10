interface NavbarProps {
  onOrderQuery: () => void;
}

export function Navbar({ onOrderQuery }: NavbarProps) {
  return (
    <nav className="navbar">
      <div className="logo">🔑 CardKey</div>
      <div className="nav-links">
        <a href="#" onClick={(e) => { e.preventDefault(); onOrderQuery(); }}>
          订单查询
        </a>
      </div>
    </nav>
  );
}
