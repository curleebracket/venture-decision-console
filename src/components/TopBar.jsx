export default function TopBar({ status, progressPct, onBack, onRestart, canGoBack }) {
  return (
    <header className="topbar">
      <div className="topbar__left">
        <div className="brand">
          <div className="brand__title">Decision Tree Console</div>
          <div className="brand__subtitle">Interviewer UI demo</div>
        </div>

        <span className={`pill pill--${status.toLowerCase().replace(/\s/g, "")}`}>
          {status}
        </span>
      </div>

      <div className="topbar__right">
        <div className="progressMeta">
          <div className="muted">Progress</div>
          <div className="progress">
            <div className="progress__bar" style={{ width: `${progressPct}%` }} />
          </div>
        </div>

        <div className="topbar__actions">
          <button className="btn btn--ghost" onClick={onBack} disabled={!canGoBack}>
            Back
          </button>
          <button className="btn" onClick={onRestart}>
            Restart
          </button>
        </div>
      </div>
    </header>
  );
}
