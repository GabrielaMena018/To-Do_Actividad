import { useEffect } from "react";

const V = {
  success: { bg: "var(--green-soft)",   border: "var(--green)",         color: "#065f46", icon: "✅" },
  error:   { bg: "var(--red-soft)",     border: "var(--red)",           color: "var(--red-dark)", icon: "❌" },
  info:    { bg: "var(--primary-soft)", border: "var(--primary-light)", color: "var(--primary-dark)", icon: "ℹ️" },
};

const Toast = ({ toast, onClose }) => {
  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(onClose, 3500);
    return () => clearTimeout(t);
  }, [toast, onClose]);

  if (!toast) return null;
  const v = V[toast.type] || V.info;

  return (
    <div className="anim-right" style={{
      position: "fixed", bottom: 24, right: 24, zIndex: 9999,
      background: v.bg, border: `1.5px solid ${v.border}`,
      color: v.color, borderRadius: "var(--r2)",
      padding: "12px 16px", boxShadow: "var(--s2)",
      display: "flex", alignItems: "center", gap: 10,
      maxWidth: 340, fontSize: ".9rem", fontWeight: 500,
    }}>
      <span style={{ fontSize: "1.1rem" }}>{v.icon}</span>
      <span style={{ flex: 1 }}>{toast.message}</span>
      <button onClick={onClose} style={{
        background: "none", border: "none", cursor: "pointer",
        color: v.color, fontSize: "1.1rem", opacity: .6, padding: 0,
      }}>×</button>
    </div>
  );
};

export default Toast;
