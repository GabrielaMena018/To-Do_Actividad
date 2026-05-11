import { useState } from "react";
import PrimaryBtn from "../auth/PrimaryBtn.jsx";
import AlertBox   from "../auth/AlertBox.jsx";

const TaskForm = ({ onClose, onSubmit, taskToEdit = null }) => {
  const editing = !!taskToEdit;
  const [form, setForm] = useState({
    title:       taskToEdit?.title       || "",
    description: taskToEdit?.description || "",
    subject:     taskToEdit?.subject     || "",
    priority:    taskToEdit?.priority    || "medium",
    dueDate:     taskToEdit?.dueDate
      ? new Date(taskToEdit.dueDate).toISOString().split("T")[0]
      : "",
  });
  const [error,   setError]   = useState("");
  const [loading, setLoading] = useState(false);

  const ch = e => setForm(p => ({ ...p, [e.target.name]: e.target.value }));

  const submit = async e => {
    e.preventDefault(); setError("");
    if (!form.title.trim()) { setError("El título es obligatorio"); return; }
    setLoading(true);
    const r = await onSubmit(form);
    setLoading(false);
    if (r?.success) onClose();
    else setError(r?.message || "Error al guardar");
  };

  const inputCls = "w-full px-3 py-2.5 rounded-xl border border-[#e2d9f3] bg-[#f4f0fb] text-[#1e1b4b] text-sm outline-none focus:border-purple-400 focus:ring-2 focus:ring-purple-100 transition-all";
  const labelCls = "block text-xs font-bold uppercase tracking-wider text-gray-400 mb-1.5";

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 bg-black/30 backdrop-blur-sm flex items-center justify-center p-4"
    >
      <div
        onClick={e => e.stopPropagation()}
        className="anim-scale bg-white rounded-3xl p-7 w-full max-w-md shadow-s3"
      >
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-base font-bold text-[#1e1b4b]">
            {editing ? "✏️ Editar tarea" : "✨ Nueva tarea"}
          </h2>
          <button
            onClick={onClose}
            className="text-gray-300 hover:text-gray-500 text-2xl leading-none bg-transparent border-none"
          >×</button>
        </div>

        <form onSubmit={submit} className="flex flex-col gap-4">
          {/* Título */}
          <div>
            <label className={labelCls}>Título *</label>
            <input
              name="title" value={form.title} onChange={ch}
              placeholder="¿Qué necesitas hacer?" required
              className={inputCls}
            />
          </div>

          {/* Materia */}
          <div>
            <label className={labelCls}>Materia</label>
            <input
              name="subject" value={form.subject} onChange={ch}
              placeholder="Ej: Matemáticas, Programación…"
              className={inputCls}
            />
          </div>

          {/* Descripción */}
          <div>
            <label className={labelCls}>Descripción (opcional)</label>
            <textarea
              name="description" value={form.description} onChange={ch}
              placeholder="Detalles adicionales…" rows={2}
              className={`${inputCls} resize-y`}
            />
          </div>

          {/* Prioridad + Fecha */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className={labelCls}>Prioridad</label>
              <select name="priority" value={form.priority} onChange={ch} className={`${inputCls} cursor-pointer`}>
                <option value="low">🟢 Baja</option>
                <option value="medium">🟡 Media</option>
                <option value="high">🔴 Alta</option>
              </select>
            </div>
            <div>
              <label className={labelCls}>Fecha límite</label>
              <input type="date" name="dueDate" value={form.dueDate} onChange={ch}
                className={`${inputCls} cursor-pointer`} />
            </div>
          </div>

          <AlertBox type="error" message={error} />

          <div className="flex gap-2.5 justify-end mt-1">
            <button
              type="button" onClick={onClose}
              className="px-4 py-2 rounded-xl border border-[#e2d9f3] text-gray-500 text-sm font-medium bg-transparent hover:bg-gray-50 transition-all"
            >Cancelar</button>
            <div className="w-40">
              <PrimaryBtn loading={loading}>
                {editing ? "Guardar cambios" : "Crear tarea"}
              </PrimaryBtn>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default TaskForm;
