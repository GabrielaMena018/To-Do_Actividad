const PRIORITY = {
    low:    { bg: "bg-green-50",  text: "text-green-800",  dot: "bg-green-400",  label: "Baja"  },
    medium: { bg: "bg-yellow-50", text: "text-yellow-800", dot: "bg-yellow-400", label: "Media" },
    high:   { bg: "bg-red-50",    text: "text-red-700",    dot: "bg-red-400",    label: "Alta"  },
  };
  
  const STATUS_OPTS = [
    { value: "pendiente",   label: "⏳ Pendiente",    bg: "bg-yellow-50",  text: "text-yellow-800" },
    { value: "en progreso", label: "🔄 En progreso",  bg: "bg-purple-50",  text: "text-purple-800" },
    { value: "completado",  label: "✅ Completado",   bg: "bg-green-50",   text: "text-green-800"  },
  ];
  
  const fmtDate   = d  => d ? new Date(d).toLocaleDateString("es-ES", { day:"2-digit", month:"short", year:"numeric" }) : null;
  const isOverdue = (d, status) => status !== "completado" && d && new Date(d) < new Date();
  
  const TaskCard = ({ task, onStatusChange, onEdit, onDelete }) => {
    const p       = PRIORITY[task.priority] || PRIORITY.medium;
    const date    = fmtDate(task.dueDate);
    const overdue = isOverdue(task.dueDate, task.status);
    const done    = task.status === "completado";
    const current = STATUS_OPTS.find(s => s.value === (task.status || "pendiente")) || STATUS_OPTS[0];
  
    return (
      <div className={`anim-up bg-white rounded-2xl p-4 shadow-s1 border transition-all duration-200 flex gap-3 items-start
        ${done ? "border-green-100 opacity-75" : "border-[#e2d9f3]"}`}
      >
        {/* Contenido */}
        <div className="flex-1 min-w-0">
          <p className={`font-semibold text-sm sm:text-base break-words mb-1
            ${done ? "line-through text-gray-400" : "text-[#1e1b4b]"}`}>
            {task.title}
          </p>
  
          {task.subject && (
            <p className="text-xs font-semibold text-purple-500 mb-1.5">
              📚 {task.subject}
            </p>
          )}
  
          {task.description && (
            <p className="text-xs text-gray-500 mb-2 break-words">{task.description}</p>
          )}
  
          <div className="flex flex-wrap gap-1.5 items-center">
            {/* Badge prioridad */}
            <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold ${p.bg} ${p.text}`}>
              <span className={`w-1.5 h-1.5 rounded-full ${p.dot}`} />
              {p.label}
            </span>
            {/* Fecha */}
            {date && (
              <span className={`text-xs font-medium ${overdue ? "text-red-600" : "text-gray-400"}`}>
                📅 {date}{overdue ? " · Vencida" : ""}
              </span>
            )}
          </div>
        </div>
  
        {/* Combo estado + acciones */}
        <div className="flex flex-col items-end gap-2 shrink-0">
          {/* Select estado */}
          <select
            value={task.status || "pendiente"}
            onChange={e => onStatusChange(task._id, e.target.value)}
            className={`text-xs font-bold px-2 py-1 rounded-lg border border-[#e2d9f3] cursor-pointer outline-none transition-all
              ${current.bg} ${current.text}`}
          >
            {STATUS_OPTS.map(s => (
              <option key={s.value} value={s.value}>{s.label}</option>
            ))}
          </select>
  
          {/* Botones */}
          <div className="flex gap-1.5">
            <button
              onClick={() => onEdit(task)}
              title="Editar"
              className="w-7 h-7 rounded-lg border border-[#e2d9f3] bg-transparent flex items-center justify-center text-sm hover:bg-purple-50 hover:border-transparent transition-all"
            >✏️</button>
            <button
              onClick={() => onDelete(task._id)}
              title="Eliminar"
              className="w-7 h-7 rounded-lg border border-[#e2d9f3] bg-transparent flex items-center justify-center text-sm hover:bg-red-50 hover:border-transparent transition-all"
            >🗑️</button>
          </div>
        </div>
      </div>
    );
  };
  
  export default TaskCard;
  