const StepBar = ({ steps, current }) => (
    <div style={{ display: "flex", alignItems: "center", gap: 0, marginBottom: 28 }}>
      {steps.map((s, i) => {
        const done   = i < current;
        const active = i === current;
        return (
          <div key={i} style={{ display: "flex", alignItems: "center", flex: i < steps.length - 1 ? 1 : 0 }}>
            {/* Círculo */}
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 4, flexShrink: 0 }}>
              <div style={{
                width: 30, height: 30, borderRadius: "50%",
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: ".8rem", fontWeight: 700,
                background: done || active ? "var(--pink)" : "var(--border)",
                color: done || active ? "white" : "var(--txt3)",
                boxShadow: active ? "0 0 0 4px var(--primary-soft)" : "none",
                transition: "var(--t)",
              }}>
                {done ? "✓" : i + 1}
              </div>
              <span style={{ fontSize: ".7rem", fontWeight: 600, color: active ? "var(--pink)" : "var(--txt3)", whiteSpace: "nowrap" }}>
                {s.label}
              </span>
            </div>
            {/* Línea conectora */}
            {i < steps.length - 1 && (
              <div style={{
                flex: 1, height: 2, margin: "0 6px", marginBottom: 18,
                background: done ? "var(--primary)" : "var(--border)",
                transition: "var(--t)",
              }} />
            )}
          </div>
        );
      })}
    </div>
  );
  
  export default StepBar;
  