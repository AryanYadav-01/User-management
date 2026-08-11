import { useEffect, useRef } from "react";

// A minimal, dependency-free modal used to confirm destructive actions
// (deleting a user) so a stray click can't remove a record by accident.
export default function ConfirmDialog({
  title,
  description,
  confirmLabel = "Delete",
  isBusy = false,
  onConfirm,
  onCancel,
}) {
  const cancelRef = useRef(null);

  useEffect(() => {
    cancelRef.current?.focus();
    function onKey(e) {
      if (e.key === "Escape") onCancel();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onCancel]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="confirm-title"
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(16, 24, 26, 0.45)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 200,
        padding: 16,
      }}
      onClick={onCancel}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          background: "var(--surface)",
          borderRadius: "var(--radius-md)",
          boxShadow: "var(--shadow-lg)",
          padding: 24,
          maxWidth: 380,
          width: "100%",
        }}
      >
        <h3 id="confirm-title" style={{ marginBottom: 8, fontSize: "1.05rem" }}>
          {title}
        </h3>
        <p style={{ color: "var(--ink-muted)", fontSize: "0.9rem", marginBottom: 20 }}>
          {description}
        </p>
        <div style={{ display: "flex", gap: 10, justifyContent: "flex-end" }}>
          <button
            ref={cancelRef}
            className="btn btn-ghost"
            onClick={onCancel}
            disabled={isBusy}
          >
            Cancel
          </button>
          <button className="btn btn-danger" onClick={onConfirm} disabled={isBusy}>
            {isBusy ? "Deleting…" : confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
