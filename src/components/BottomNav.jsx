function BottomNav() {
  return (
    <nav className="bottom-nav">
      <div className="nav-item active">
        <div className="nav-icon">🏠</div>
        <span>홈</span>
      </div>
      <div className="nav-item">
        <div className="nav-icon">💎</div>
        <span>혜택</span>
      </div>
      <div className="nav-item">
        <div className="nav-icon">👜</div>
        <span>토스페이</span>
      </div>
      <div className="nav-item">
        <div className="nav-icon">📊</div>
        <span>주식</span>
      </div>
      <div className="nav-item">
        <div className="nav-icon">☰</div>
        <span>전체</span>
      </div>
    </nav>
  );
}

export default BottomNav;