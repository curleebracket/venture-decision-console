import { useEffect, useMemo, useState } from "react";

function isTypingTarget(el) {
  if (!el) return false;
  const tag = el.tagName?.toLowerCase();
  return tag === "input" || tag === "textarea" || el.isContentEditable;
}

export default function QuestionPanel({
  node,
  onChooseOption,
  onSubmitInput,
  onBack,
  isEnd,
  keyboardEnabled = true
}) {
  const [draft, setDraft] = useState("");

  useEffect(() => {
    setDraft("");
  }, [node?.id]);

  const optionCount = node?.options?.length ?? 0;

  const shortcutMap = useMemo(() => {
    const map = new Map();
    if (node?.type === "singleChoice") {
      node.options.forEach((opt, idx) => {
        map.set(String(idx + 1), opt);
      });
    }
    return map;
  }, [node]);

  useEffect(() => {
    if (!keyboardEnabled) return;

    const onKeyDown = (e) => {
      if (isTypingTarget(document.activeElement)) {
        // Allow Enter to submit input nodes while typing
        if (e.key === "Enter" && (node?.type === "text" || node?.type === "number") && !isEnd) {
          e.preventDefault();
          onSubmitInput(draft);
        }
        return;
      }

      if (e.key === "Backspace" && !isEnd) {
        e.preventDefault();
        onBack();
        return;
      }

      if (node?.type === "singleChoice" && shortcutMap.has(e.key) && !isEnd) {
        e.preventDefault();
        onChooseOption(shortcutMap.get(e.key));
        return;
      }

      if (e.key === "Enter" && (node?.type === "text" || node?.type === "number") && !isEnd) {
        e.preventDefault();
        onSubmitInput(draft);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [keyboardEnabled, node, shortcutMap, draft, isEnd, onBack, onChooseOption, onSubmitInput]);

  if (!node) {
    return (
      <section className="panel">
        <h2>Current Question</h2>
        <p className="muted">No node loaded.</p>
      </section>
    );
  }

  const showHelp = Boolean(node.help);
  const title = node.title ?? "Question";
  const prompt = node.prompt ?? "";

  return (
    <section className="panel">
      <div className="panelHeader">
        <h2>Current Question</h2>
        <div className="muted">Type: {node.type}</div>
      </div>

      <div className="questionCard">
        <div className="questionCard__title">{title}</div>
        <div className="questionCard__prompt">{prompt}</div>
        {showHelp && <div className="questionCard__help">{node.help}</div>}
      </div>

      {node.type === "singleChoice" && (
        <div className="options">
          {node.options.map((opt, idx) => (
            <button
              key={opt.label}
              className="optionBtn"
              onClick={() => onChooseOption(opt)}
              disabled={isEnd}
            >
              <span className="optionBtn__key">{idx + 1}</span>
              <span className="optionBtn__label">{opt.label}</span>
            </button>
          ))}
          <div className="muted small" style={{ marginTop: 10 }}>
            Keyboard: press <b>1</b>–<b>{optionCount}</b> to choose • <b>Backspace</b> to go back
          </div>
        </div>
      )}

      {(node.type === "text" || node.type === "number") && (
        <div className="inputRow">
          <label className="field">
            <span className="field__label">{node.type === "number" ? "Enter a number" : "Enter text"}</span>
            <input
              className="input"
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              placeholder={node.placeholder || ""}
              inputMode={node.type === "number" ? "numeric" : "text"}
              disabled={isEnd}
            />
          </label>

          <button
            className="btn"
            onClick={() => onSubmitInput(draft)}
            disabled={isEnd || (draft ?? "").trim().length === 0}
          >
            Next
          </button>

          <div className="muted small" style={{ marginTop: 10 }}>
            Keyboard: <b>Enter</b> to submit • <b>Backspace</b> to go back
          </div>
        </div>
      )}

      {node.type === "end" && (
        <div className="endCard">
          <div className="endCard__big">{node.outcome || "Complete"}</div>
          <div className="muted">{node.prompt || ""}</div>
        </div>
      )}
    </section>
  );
}
