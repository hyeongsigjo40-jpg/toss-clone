import "./App.css";
import AccountItem from "./components/AccountItem";
import SectionCard from "./components/SectionCard";
import QuickMenu from "./components/QuickMenu";
import BottomNav from "./components/BottomNav";

function App() {
  return (
    <div className="app">
      <div className="phone-frame">
        <header className="top-header">
          <div className="logo-wrap">
            <div className="logo-mark"></div>
            <span className="logo-text">toss</span>
          </div>

          <div className="header-actions">
            <span>📍</span>
            <span>🔔</span>
          </div>
        </header>

        <div className="bank-box">
          <span>토스뱅크</span>
          <span className="arrow">›</span>
        </div>

        <SectionCard>
          <AccountItem
            icon="💙"
            title="토스뱅크 통장"
            amount="150,009원"
            buttonText="송금"
            iconClass="blue"
          />

          <AccountItem
            icon="✳️"
            title="달러라2030통장"
            amount="73,820원"
            buttonText="송금"
            iconClass="gold"
          />

          <AccountItem
            icon="🟣"
            title="투자 모아보기 · 8개"
            amount="90,000,000원"
            extra="+12.5%"
            iconClass="invest"
          />

          <div className="card-footer-link">
            내 계좌 · 대출 · 증권 · 포인트 보기 <span>›</span>
          </div>
        </SectionCard>

        <SectionCard>
          <AccountItem
            icon="💳"
            title="이번 달 소비"
            amount="125,000원"
            badge="새 내역 1건"
            iconClass="card"
          />

          <div className="divider"></div>

          <AccountItem
            icon="D-3"
            title="3월 25일 낼 카드값"
            amount="921,000원"
            iconClass="due"
          />
        </SectionCard>

        <SectionCard>
          <div className="credit-row">
            <div className="credit-left">
              <div className="credit-icon">◔</div>
              <span>내 신용 점수</span>
            </div>
            <span className="arrow">›</span>
          </div>

          <div className="divider"></div>

          <QuickMenu />
        </SectionCard>

        <BottomNav />
      </div>
    </div>
  );
}

export default App;