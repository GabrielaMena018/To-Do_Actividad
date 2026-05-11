const PrimaryBtn = ({ children, loading, disabled, onClick, type = "submit", color = "pink" }) => {
    const grad = color === "pink"
      ? "linear-gradient(135deg,#ec4899,#FFB2D1)"
      : "linear-gradient(135deg,#FFB2D1,#6d28d9)";
    return (
      <button
        type={type}
        onClick={onClick}
        disabled={loading || disabled}
        style={{
          width: "100%", padding: "13px",
          borderRadius: "var(--r2)", border: "none",
          background: grad, color: "white",
          fontWeight: 700, fontSize: ".95rem",
          cursor: (loading || disabled) ? "not-allowed" : "pointer",
          opacity: (loading || disabled) ? .65 : 1,
          boxShadow: "0 4px 14px rgba(139,92,246,.35)",
          letterSpacing: ".01em",
          transition: "var(--t)",
        }}
        onMouseEnter={e => { if (!loading && !disabled) e.currentTarget.style.transform = "translateY(-1px)"; e.currentTarget.style.boxShadow = "0 6px 20px rgba(139,92,246,.45)"; }}
        onMouseLeave={e => { e.currentTarget.style.transform = "none"; e.currentTarget.style.boxShadow = "0 4px 14px rgba(139,92,246,.35)"; }}
      >
        {loading ? (
          <span style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }}>
            <span style={{ width: 16, height: 16, borderRadius: "50%", border: "2px solid rgba(255,255,255,.4)", borderTopColor: "white", display: "inline-block", animation: "spin .7s linear infinite" }} />
            Procesando…
          </span>
        ) : children}
      </button>
    );
  };
  
  export default PrimaryBtn;
  