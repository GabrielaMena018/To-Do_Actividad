const STATUS = [
    { v: "",      l: "Todas" },
    { v: "false", l: "⏳ Pendientes" },
    { v: "true",  l: "✅ Completadas" },
  ];
  const PRIO = [
    { v: "",       l: "Cualquier prioridad" },
    { v: "high",   l: "🔴 Alta" },
    { v: "medium", l: "🟡 Media" },
    { v: "low",    l: "🟢 Baja" },
  ];
  
  const Chip = ({ label, active, onClick }) => (
    <button onClick={onClick} style={{
      padding: "5px 12px", borderRadius: 99, fontSize: ".78rem", fontWeight: 600,
      border: "1.5px solid", cursor: "pointer", whiteSpace: "nowrap", transition: "var(--t)",
      borderColor: active ? "var(--primary)" : "var(--border)",
      background:  active ? "var(--primary)" : "transparent",
      color:       active ? "white" : "var(--txt2)",
    }}>
      {label}
    </button>
  );
  
  const TaskFilters = ({ filters, onChange }) => (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 6, alignItems: "center" }}>
      {STATUS.map(s => (
        <Chip key={s.v} label={s.l} active={filters.completed === s.v}
          onClick={() => onChange({ ...filters, completed: s.v })} />
      ))}
      <div style={{ width: 1, height: 18, background: "var(--border)", margin: "0 2px" }} />
      {PRIO.map(p => (
        <Chip key={p.v} label={p.l} active={filters.priority === p.v}
          onClick={() => onChange({ ...filters, priority: p.v })} />
      ))}
    </div>
  );
  
  export default TaskFilters;
  