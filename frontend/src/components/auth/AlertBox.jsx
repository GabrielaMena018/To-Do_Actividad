const VARIANTS = {
    error:   { bg: "var(--red-soft)",    border: "var(--red)",     color: "var(--red-dark)", icon: "⚠️" },
    success: { bg: "var(--green-soft)",  border: "var(--green)",   color: "#065f46",         icon: "✅" },
    info:    { bg: "var(--primary-soft)",border: "var(--primary-light)", color: "var(--primary-dark)", icon: "ℹ️" },
  };
  
  const AlertBox = ({ type = "error", message }) => {
    if (!message) return null;
    const v = VARIANTS[type] || VARIANTS.error;
    return (
      <div className="anim-in" style={{
        background: v.bg, border: `1px solid ${v.border}`,
        color: v.color, borderRadius: "var(--r1)",
        padding: "10px 14px", fontSize: ".86rem", fontWeight: 500,
        display: "flex", alignItems: "flex-start", gap: 8,
      }}>
        <span style={{ flexShrink: 0 }}>{v.icon}</span>
        <span>{message}</span>
      </div>
    );
  };
  
  export default AlertBox;