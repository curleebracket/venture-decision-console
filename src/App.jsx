import { useEffect, useMemo, useState } from "react";
import { tree } from "./data/tree";
import TopBar from "./components/TopBar";
import QuestionPanel from "./components/QuestionPanel";
import DataStream from "./components/DataStream";
import ConfirmDialog from "./components/ConfirmDialog";
import Toast from "./components/Toast";

const STORAGE_KEY = "venture_decision_console_v1";

function isHighImpactOutcome(nextNode) {
  if (!nextNode) return false;
  if (nextNode.type !== "end") return false;
  const o = String(nextNode.outcome || "").toLowerCase();
  return o.includes("refusal") || o.includes("disqualified");
}

function buildPayload(answers, currentOutcome) {
  const result = {};
  for (const a of answers) {
    result[a.nodeId] = a.value;
  }
  if (currentOutcome) result.result = currentOutcome;
  result.audit = answers.map((a) => ({
    nodeId: a.nodeId,
    title: a.title,
    value: a.value,
    ts: a.ts
  }));
  return result;
}

export default function App() {
  const [currentNodeId, setCurrentNodeId] = useState(tree.startNodeId);
  const [answers, setAnswers] = useState([]);
  const [history, setHistory] = useState([]); // stack of { nodeId, answersLen }
  const [status, setStatus] = useState("In Progress");

  const [confirm, setConfirm] = useState({ open: false, pending: null });
  const [toast, setToast] = useState({ open: false, message: "" });

  const currentNode = tree.nodes[currentNodeId];

  const outcome = useMemo(() => {
    if (currentNode?.type === "end") return currentNode.outcome || "Complete";
    return null;
  }, [currentNode]);

  const payload = useMemo(() => {
    return buildPayload(answers, outcome);
  }, [answers, outcome]);

  const progressPct = useMemo(() => {
    // rough demo: expected ~6 steps; cap at 100
    const pct = Math.min(100, Math.round((answers.length / 6) * 100));
    return pct;
  }, [answers.length]);

  const canGoBack = history.length > 0 && status === "In Progress";

  // Update status when reaching end
  useEffect(() => {
    if (!currentNode) return;

    if (currentNode.type === "end") {
      const o = String(currentNode.outcome || "").toLowerCase();
      if (o.includes("disqualified")) setStatus("Disqualified");
      else if (o.includes("refusal")) setStatus("Refusal");
      else setStatus("Completed");
    } else {
      setStatus("In Progress");
    }
  }, [currentNodeId]); // eslint-disable-line react-hooks/exhaustive-deps

  // LocalStorage autosave
  useEffect(() => {
    const state = { currentNodeId, answers, history, status };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [currentNodeId, answers, history, status]);

  // Resume on load if exists
  useEffect(() => {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return;
    try {
      const saved = JSON.parse(raw);
      if (saved?.currentNodeId && saved?.answers && saved?.history) {
        setCurrentNodeId(saved.currentNodeId);
        setAnswers(saved.answers);
        setHistory(saved.history);
        setStatus(saved.status || "In Progress");
      }
    } catch {
      // ignore
    }
  }, []);

  function goToNode(nextId, auditEntry) {
    setHistory((h) => [...h, { nodeId: currentNodeId, answersLen: answers.length }]);
    setAnswers((a) => [...a, auditEntry]);
    setCurrentNodeId(nextId);
  }

  function handleChooseOption(opt) {
    if (!currentNode || currentNode.type !== "singleChoice") return;

    const nextId = opt.next;
    const nextNode = tree.nodes[nextId];

    const entry = {
      nodeId: currentNode.id,
      title: currentNode.title,
      value: opt.value,
      valueLabel: opt.label,
      ts: Date.now()
    };

    if (isHighImpactOutcome(nextNode)) {
      setConfirm({
        open: true,
        pending: { nextId, entry, nextOutcome: nextNode.outcome }
      });
      return;
    }

    goToNode(nextId, entry);
  }

  function resolveNextFromInput(node, rawValue) {
    const trimmed = String(rawValue ?? "").trim();
    if (node.type === "number") {
      const n = Number(trimmed);
      if (Number.isNaN(n)) return { ok: false, error: "Please enter a valid number." };
      if (typeof node.min === "number" && n < node.min) return { ok: false, error: `Minimum is ${node.min}.` };
      if (typeof node.max === "number" && n > node.max) return { ok: false, error: `Maximum is ${node.max}.` };

      const next = typeof node.next === "function" ? node.next(n) : node.next;
      return { ok: true, value: n, nextId: next };
    }

    // text
    if (trimmed.length === 0) return { ok: false, error: "Please enter a value." };
    const next = typeof node.next === "function" ? node.next(trimmed) : node.next;
    return { ok: true, value: trimmed, nextId: next };
  }

  function handleSubmitInput(rawValue) {
    if (!currentNode || (currentNode.type !== "text" && currentNode.type !== "number")) return;

    const r = resolveNextFromInput(currentNode, rawValue);
    if (!r.ok) {
      setToast({ open: true, message: r.error });
      return;
    }

    const nextNode = tree.nodes[r.nextId];

    const entry = {
      nodeId: currentNode.id,
      title: currentNode.title,
      value: r.value,
      valueLabel: r.value,
      ts: Date.now()
    };

    if (isHighImpactOutcome(nextNode)) {
      setConfirm({
        open: true,
        pending: { nextId: r.nextId, entry, nextOutcome: nextNode.outcome }
      });
      return;
    }

    goToNode(r.nextId, entry);
  }

  function handleBack() {
    if (!canGoBack) return;
    const last = history[history.length - 1];
    setHistory((h) => h.slice(0, -1));
    setAnswers((a) => a.slice(0, last.answersLen));
    setCurrentNodeId(last.nodeId);
  }

  function handleRestart() {
    setConfirm({ open: false, pending: null });
    setToast({ open: true, message: "Restarted." });
    setAnswers([]);
    setHistory([]);
    setCurrentNodeId(tree.startNodeId);
    setStatus("In Progress");
    localStorage.removeItem(STORAGE_KEY);
  }

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(JSON.stringify(payload, null, 2));
      setToast({ open: true, message: "JSON copied to clipboard." });
    } catch {
      setToast({ open: true, message: "Copy failed (browser permissions)." });
    }
  }

  function confirmHighImpact() {
    const p = confirm.pending;
    if (!p) return;
    setConfirm({ open: false, pending: null });
    goToNode(p.nextId, p.entry);
  }

  function cancelHighImpact() {
    setConfirm({ open: false, pending: null });
  }

  const isEnd = currentNode?.type === "end";

  return (
    <div className="app">
      <TopBar
        status={status}
        progressPct={progressPct}
        onBack={handleBack}
        onRestart={handleRestart}
        canGoBack={canGoBack}
      />

      <main className="layout">
        <QuestionPanel
          node={currentNode}
          onChooseOption={handleChooseOption}
          onSubmitInput={handleSubmitInput}
          onBack={handleBack}
          isEnd={isEnd}
          keyboardEnabled
        />

        <DataStream answers={answers} payload={payload} onCopy={handleCopy} />
      </main>

      <ConfirmDialog
        open={confirm.open}
        title="Confirm selection"
        message={`This choice ends the flow with: ${confirm.pending?.nextOutcome || "End"}. Continue?`}
        confirmText="Yes, continue"
        cancelText="Cancel"
        onConfirm={confirmHighImpact}
        onCancel={cancelHighImpact}
      />

      <Toast
        open={toast.open}
        message={toast.message}
        onClose={() => setToast({ open: false, message: "" })}
      />
    </div>
  );
}
