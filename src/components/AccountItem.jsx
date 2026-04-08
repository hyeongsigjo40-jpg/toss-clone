function AccountItem({
  icon,
  title,
  amount,
  buttonText,
  extra,
  badge,
  iconClass = "",
}) {
  return (
    <div className="account-item">
      <div className="account-left">
        <div className={`account-icon ${iconClass}`}>{icon}</div>

        <div className="account-text">
          <p className="account-title">{title}</p>
          <div className="account-amount-row">
            <span className="account-amount">{amount}</span>
            {extra && <span className="account-extra">{extra}</span>}
          </div>
        </div>
      </div>

      {buttonText && <button className="account-button">{buttonText}</button>}
      {badge && <div className="account-badge">{badge}</div>}
    </div>
  );
}

export default AccountItem;