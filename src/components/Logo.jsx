export default function Logo({ onClick }) {
  return (
    <div className="logo" onClick={onClick}>
      <svg width="34" height="40" viewBox="0 0 34 40" fill="none" aria-hidden="true">
        <rect x="11" y="2" width="12" height="6.5" rx="3.2" fill="currentColor" />
        <rect x="9.5" y="10.5" width="15" height="6.5" rx="3.2" fill="currentColor" opacity=".85" />
        <rect x="8.5" y="19" width="17" height="6.5" rx="3.2" fill="currentColor" opacity=".7" />
        <rect x="9.5" y="27.5" width="15" height="6.5" rx="3.2" fill="currentColor" opacity=".55" />
        <path d="M26 36c4-1 6-5 5-9-4 1-6 5-5 9z" fill="var(--leaf)" />
      </svg>
      <span className="logo-txt">
        <span className="logo-nome">Alinha</span>
        <span className="logo-sub">Quiropraxia e Bem-estar</span>
      </span>
    </div>
  );
}
