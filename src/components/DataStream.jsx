export default function DataStream({ answers, payload, onCopy }) {
  return (
    <section className="panel">
      <div className="panelHeader">
        <h2>Data Stream</h2>
        <button className="btn btn--ghost" onClick={onCopy} disabled={!payload}>
          Copy JSON
        </button>
      </div>

      <div className="stream">
        <div className="stream__section">
          <div className="stream__title">Breadcrumb</div>
          <div className="breadcrumb">
            {answers.length === 0 ? (
              <span className="muted">No answers yet.</span>
            ) : (
              answers.map((a, idx) => (
                <span key={a.ts} className="crumb">
                  {a.title || a.nodeId}
                  {idx < answers.length - 1 ? <span className="sep">→</span> : null}
                </span>
              ))
            )}
          </div>
        </div>

        <div className="stream__section">
          <div className="stream__title">Audit Trail</div>
          <div className="audit">
            {answers.length === 0 ? (
              <div className="muted">Selections will appear here.</div>
            ) : (
              answers.slice().reverse().map((a) => (
                <div key={a.ts} className="auditRow">
                  <div className="auditRow__left">
                    <div className="auditRow__q">{a.title}</div>
                    <div className="auditRow__meta muted">
                      {a.nodeId} • {new Date(a.ts).toLocaleTimeString()}
                    </div>
                  </div>
                  <div className="auditRow__right">{String(a.valueLabel ?? a.value)}</div>
                </div>
              ))
            )}
          </div>
        </div>

        <div className="stream__section">
          <div className="stream__title">Payload</div>
          <pre className="code">
{payload ? JSON.stringify(payload, null, 2) : `{\n  "message": "Answer questions to generate JSON payload"\n}`}
          </pre>
        </div>
      </div>
    </section>
  );
}
